const express = require("express");
const session = require("express-session");

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.use(session({
  secret: "wa-bot-secret",
  resave: false,
  saveUninitialized: true
}));

// LOGIN PAGE
app.get("/", (req, res) => {
  if (req.session.login) {
    return res.redirect("/dashboard");
  }
  res.sendFile(__dirname + "/public/index.html");
});

// LOGIN PROCESS
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === "admin" && password === "admin") {
    req.session.login = true;
    res.redirect("/dashboard");
  } else {
    res.send("Login gagal!");
  }
});

// DASHBOARD
app.get("/dashboard", (req, res) => {
  if (!req.session.login) return res.redirect("/");

  res.send(`
    <h1>Dashboard Bot WhatsApp</h1>
    <p>Status Bot: <b>OFF</b></p>
    <form method="POST" action="/start-bot">
      <button type="submit">Start Bot</button>
    </form>
    <br>
    <a href="/logout">Logout</a>
  `);
});

// START BOT (placeholder)
app.post("/start-bot", (req, res) => {
  console.log("Bot mulai dijalankan...");
  // nanti di sini kamu hubungkan ke Baileys / whatsapp-web.js
  res.send("Bot berhasil dijalankan (dummy) <br><a href='/dashboard'>Kembali</a>");
});

// LOGOUT
app.get("/logout", (req, res) => {
  req.session.destroy();
  res.redirect("/");
});

app.listen(PORT, () => {
  console.log(`Server jalan di http://localhost:${PORT}`);
});
