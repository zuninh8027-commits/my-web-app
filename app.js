const express = require('express');
const app = express();
const PORT = 3000;

app.set('view engine', 'pug');
app.use(express.urlencoded({ extended: true }));

const posts = [];

app.get('/', (req, res) => {
  res.render('index', { posts: posts });
});

app.post('/post', (req, res) => {
  const message = req.body.message;
  // 画面から送られてきた名前（username）を受け取る
  let username = req.body.username;
  
  // もし名前が空欄だったら「名無しさん」にする
  if (!username || username.trim() === '') {
    username = '名無しさん';
  }
  
  const now = new Date();
  const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

  if (message) {
    posts.push({
      name: username, // 受け取った名前を記録
      time: timeString,
      message: message
    });
  }
  res.redirect('/');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});