import Menu from "./components/Menu";
import About from "./components/About";
import Banner from "./components/Banner";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Ours from "./components/Ours";
import Rooms from "./components/Rooms";

export default function App() {
  return (
    <>
      <Menu />
      <Banner />
      <div className="w3-content" style={{ maxWidth: "1532px;" }}>
        <Rooms />
        <About />
        <Ours />
        <Contact />
      </div>
      <Footer />
    </>
  );
}
