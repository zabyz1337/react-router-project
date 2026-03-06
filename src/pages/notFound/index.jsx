import { Link } from "react-router-dom";
import "./styles.css";

function NotFound() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <h2>Страница не найдена</h2>
      <p>Похоже, такой страницы не существует.</p>

      <Link to="/" className="home-link">
        На главную
      </Link>
    </div>
  );
}

export default NotFound;
