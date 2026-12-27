
import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, ContactShadows } from "@react-three/drei";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Menu, X } from "lucide-react";
import * as THREE from "three";

function Sculpture() {
  const group = useRef();

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.18) * 0.22;
      group.current.rotation.x =
        Math.sin(state.clock.elapsedTime * 0.12) * 0.08;
    }
  });

  return (
    <group ref={group}>
      <Float speed={1} rotationIntensity={0.12} floatIntensity={0.25}>
        <mesh>
          <icosahedronGeometry args={[1.35, 3]} />
          <meshStandardMaterial
            color="#aaa49b"
            roughness={0.3}
            metalness={0.65}
            flatShading
          />
        </mesh>

        <mesh rotation={[0.5, 0.2, 0]}>
          <torusGeometry args={[2, 0.035, 16, 120]} />
          <meshBasicMaterial color="#eee5d8" />
        </mesh>

        <mesh rotation={[1.3, 0.4, 0.5]}>
          <torusGeometry args={[2.3, 0.012, 8, 120]} />
          <meshBasicMaterial color="#817d76" />
        </mesh>
      </Float>
    </group>
  );
}

function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 40 }}
      dpr={[1, 1.5]}
      gl={{
        antialias: false,
        alpha: true,
        powerPreference: "high-performance"
      }}
      frameloop="always"
    >
      <ambientLight intensity={1.5} />
      <directionalLight position={[4, 5, 5]} intensity={3} />
      <pointLight position={[-4, -2, 3]} intensity={2} color="#d5c4aa" />

      <Suspense fallback={null}>
        <Sculpture />
        <ContactShadows
          position={[0, -2.5, 0]}
          opacity={0.3}
          blur={3}
          scale={8}
        />
      </Suspense>
    </Canvas>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);

  return (
    <main>
      <nav className="navbar">
        <a href="#" className="logo">SAM<span>.</span></a>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>HOME</a>
          <a href="#collection" onClick={() => setMenuOpen(false)}>COLLECTION</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>ABOUT</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>CONTACT</a>
        </div>

        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      <section className="hero" id="home">
        <div className="hero-top">
          <span>INDEPENDENT CREATIVE PORTFOLIO</span>
          <span>EST. 2026 — DIGITAL ART</span>
        </div>

        <div className="hero-content">
          <div className="hero-text">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="eyebrow"
            >
              ART / FORM / SPACE
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1 }}
            >
              Beyond
              <br />
              <i>the</i> Ordinary.
            </motion.h1>

            <p className="hero-description">
              An exploration of form, silence and timeless beauty.
              A personal space where art meets digital experience.
            </p>

            <a href="#collection" className="discover">
              DISCOVER THE COLLECTION
              <ArrowDown size={16} />
            </a>
          </div>

          <div className="artwork">
            <div className="artwork-label">
              <span>FIG. 001</span>
              <span>STUDY OF FORM</span>
            </div>

            <div className="scene">
              <Scene />
            </div>

            <div className="artwork-bottom">
              <span>ABSTRACT OBJECT Nº 01</span>
              <span>3D / 2026</span>
            </div>
          </div>
        </div>

        <div className="hero-footer">
          <span>SCROLL TO EXPLORE</span>
          <span>51°30' N — 00°07' W</span>
          <span>© SAM STUDIO</span>
        </div>
      </section>

      <section className="collection" id="collection">
        <div className="section-heading">
          <span>01 — SELECTED WORKS</span>
          <h2>Objects of <i>Silence.</i></h2>
          <p>A collection of shapes, textures and emotions.</p>
        </div>

        <div className="art-grid">
          <article className="art-card">
            <div className="art-image art-one">
              <div className="sphere"></div>
            </div>
            <div className="card-info">
              <span>01 / SCULPTURE</span>
              <h3>Inner Balance</h3>
              <ArrowUpRight size={20} />
            </div>
          </article>

          <article className="art-card">
            <div className="art-image art-two">
              <div className="orb"></div>
            </div>
            <div className="card-info">
              <span>02 / ABSTRACT</span>
              <h3>Quiet Geometry</h3>
              <ArrowUpRight size={20} />
            </div>
          </article>

          <article className="art-card">
            <div className="art-image art-three">
              <div className="column"></div>
            </div>
            <div className="card-info">
              <span>03 / ARCHITECTURE</span>
              <h3>Timeless Form</h3>
              <ArrowUpRight size={20} />
            </div>
          </article>
        </div>
      </section>

      <section className="about" id="about">
        <span>02 — THE PHILOSOPHY</span>
        <h2>
          Less, but
          <br />
          <i>meaningful.</i>
        </h2>
        <p>
          A personal journey through minimalism, sculpture and
          the relationship between light, space and material.
        </p>
      </section>

      <footer id="contact">
        <span>SAM. — CREATIVE PORTFOLIO</span>
        <a href="mailto:hello@example.com">
          LET'S CONNECT <ArrowUpRight size={16} />
        </a>
        <span>© 2026 ALL RIGHTS RESERVED</span>
      </footer>
    </main>
  );
}
