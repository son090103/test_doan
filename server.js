const express = require("express");
const app = express();
const port = 3000;
const path = require("path");
const database = require("./src/databases/db");
const user = require("./model/users");
// Middleware để parse form HTML (application/x-www-form-urlencoded)
app.use(express.urlencoded({ extended: true }));

// Nếu gửi JSON thì thêm dòng này
app.use(express.json());

app.get("/", (req, res) => {
  res.render("client/login.pug");
});
app.post("/login", async (req, res) => {
  try {
    console.log("body nhận được: ", req.body.email);
    console.log("body nhận được: ", req.body.password);

    const { email, password } = req.body;
    let query = { email: email };

    // Xử lý password
    if (typeof password === "string" && password.includes("$ne")) {
      query.password = { $ne: null }; // chuyển trực tiếp thành object
    } else {
      query.password = password;
    }

    console.log("query là : ", query);

    const users = await user.findOne(query);
    console.log("user là : ", users);

    if (users) {
      return res.send("Đăng nhập thành công! Welcome " + users.email);
    } else {
      return res.status(401).send("Sai email hoặc password!");
    }
  } catch (err) {
    console.error(err);
    res.status(500).send("Lỗi server");
  }
});

app.set("view engine", "pug");
app.set("views", path.join(__dirname, "./views"));

database.connect();

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
