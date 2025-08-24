const express = require("express");
const app = express();
const path = require("path");
const http = require("http");
const socketio = require("socket.io");

app.use(express.json());
const PORT = 3000;

const server = http.createServer(app);
const io = socketio(server);

app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
io.on("connection", (socket) => {
    socket.on("sendLocation", (data) => {
        io.emit("Location_received", {id: socket.id, ...data});
    });

    io.on("disconnect", () => {
        io.emit("user_disconnected", { id: socket.id });
    });
});

app.get("/", (req, res) => {
    res.render("index");
});


server.listen(PORT, () => console.log('Server running on port ' + PORT));
