import { motion } from 'framer-motion';
import { Mail, Code2, BarChart3, ExternalLink } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const GithubIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5 0-1.4-.5-2.5-1.5-3.4.1-.3.5-1.6-.1-3.3 0 0-1.2-.4-3.9 1.4-1.1-.3-2.3-.5-3.5-.5s-2.4.2-3.5.5C4 2.1 2.8 2.5 2.8 2.5c-.6 1.7-.2 3 .1 3.3-1 1-1.5 2.1-1.5 3.4 0 5 3 6.2 6 6.5-.4.3-.8 1-.9 2.1-.1.1-.2 1.3-.2 1.8 0 0 .1.9 1 .8" />
  </svg>
);

const LinkedinIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Portfolio() {
  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-slate-100 font-sans selection:bg-blue-500/30'>
      <header className='p-6 flex flex-col md:flex-row gap-4 md:gap-0 justify-between items-center max-w-6xl mx-auto backdrop-blur-md sticky top-0 z-50 border-b border-slate-700/50 bg-slate-900/50'>
        <h1 className='text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent'>
          Vanitha B
        </h1>
        <nav className='flex flex-wrap justify-center gap-4 md:gap-6 text-sm items-center font-medium mt-4 md:mt-0'>
          <a href='#about' className="hover:text-blue-400 transition-colors">About</a>
          <a href='#projects' className="hover:text-blue-400 transition-colors">Projects</a>
          <a href='#skills' className="hover:text-blue-400 transition-colors">Skills</a>
          <a href='#contact' className="hover:text-blue-400 transition-colors">Contact</a>
          <div className="w-px h-4 bg-slate-700 mx-2" />
          <a href='https://github.com/vanithabalasubramani2008-collab' target='_blank' rel='noopener noreferrer' className="text-slate-400 hover:text-white transition-colors">
            <GithubIcon size={20} />
          </a>
          <a href='https://www.linkedin.com/in/vanitha-b-683595384' target='_blank' rel='noopener noreferrer' className="text-blue-400 hover:text-blue-300 transition-colors">
            <LinkedinIcon size={20} />
          </a>
        </nav>
      </header>

      <section className='relative max-w-6xl mx-auto px-6 py-20 md:py-32 grid md:grid-cols-2 gap-12 items-center'>
        {/* Glow effect */}
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ duration: 1 }} 
          className='absolute top-0 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px] pointer-events-none'
        />
        
        <div className="relative z-10">
          <motion.h2 
            initial={{ y: 20, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            transition={{ duration: 0.8 }} 
            className='text-5xl md:text-6xl font-extrabold mb-6 leading-tight'
          >
            Premium <span className="text-blue-400">Portfolio</span>
          </motion.h2>
          <motion.p 
            initial={{ y: 20, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            transition={{ duration: 0.8, delay: 0.1 }}
            className='text-lg md:text-xl text-slate-300 mb-8 leading-relaxed'
          >
            Data Analyst Aspirant and Web Developer building practical solutions with code and creativity.
          </motion.p>
          
          <motion.div 
            initial={{ y: 20, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            transition={{ duration: 0.8, delay: 0.2 }}
            className='flex flex-wrap gap-4 mb-10 text-blue-300 font-medium'
          >
            <span className='flex items-center gap-2 px-4 py-2 bg-blue-500/10 rounded-full border border-blue-500/20'>
              <Code2 size={18} /> Web Development
            </span>
            <span className='flex items-center gap-2 px-4 py-2 bg-purple-500/10 rounded-full border border-purple-500/20 text-purple-300'>
              <BarChart3 size={18} /> Data Analytics
            </span>
          </motion.div>
          
          <motion.div 
            initial={{ y: 20, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            transition={{ duration: 0.8, delay: 0.3 }}
            className='flex gap-4'
          >
            <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-8 shadow-lg shadow-blue-900/50">
              Download Resume
            </Button>
            <Button variant='outline' className="rounded-full px-8 border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-white">
              Contact Me
            </Button>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30, scale: 0.95 }} 
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-purple-500/20 rounded-2xl blur-xl" />
          <Card className='relative rounded-2xl shadow-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-700 overflow-hidden'>
            <div className="h-2 w-full bg-gradient-to-r from-blue-500 to-purple-500" />
            <CardContent className='p-8'>
              <p className='font-bold text-xl mb-4 text-white flex items-center gap-2'>
                Highlights
              </p>
              <ul className='space-y-4 mt-3'>
                {[
                  { label: "Academic Standing", value: "CGPA 8.59" },
                  { label: "Competition", value: "TCS AI Hackathon Event" },
                  { label: "Core Focus", value: "Java & Python Projects" }
                ].map((item, i) => (
                  <li key={i} className="flex flex-col">
                    <span className="text-xs text-slate-400 uppercase tracking-widest font-semibold">{item.label}</span>
                    <span className="text-slate-200 font-medium">{item.value}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      <section id='about' className='max-w-6xl mx-auto px-6 py-16 text-center md:text-left'>
        <h3 className='text-3xl md:text-4xl font-bold mb-6 flex items-center justify-center md:justify-start gap-4'>
          <span className="w-10 h-1 bg-blue-500 rounded-full hidden md:block" />
          About Me
        </h3>
        <p className="text-lg text-slate-300 leading-relaxed max-w-3xl">
          I am a Computer Science and Business Systems student at <strong className="text-white">Rajalakshmi Engineering College</strong> focused on analytics, development, and continuous learning.
        </p>
      </section>

      <section id='projects' className='max-w-6xl mx-auto px-6 py-16 border-y border-slate-800/50 relative'>
        <div className="absolute top-0 right-0 w-full h-full bg-slate-900/20 pointer-events-none" />
        <h3 className='text-3xl md:text-4xl font-bold mb-10 relative z-10'>Featured Projects</h3>
        <div className='grid md:grid-cols-2 gap-8 relative z-10'>
          <Card className="bg-slate-900/40 border-slate-700 hover:border-blue-500/50 transition-all hover:shadow-lg hover:shadow-blue-900/20 group">
            <CardContent className='p-8 h-full flex flex-col justify-between'>
              <div>
                <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-6 text-blue-400">
                  <Code2 size={24} />
                </div>
                <h4 className='font-bold text-2xl mb-3 text-white group-hover:text-blue-400 transition-colors'>StudyGenius AI</h4>
                <p className="text-slate-400 leading-relaxed">Summarizes text and creates MCQ quizzes for students using AI integrated services.</p>
              </div>
              <div className="mt-8 flex items-center text-sm font-semibold text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity">
                View Details <ExternalLink size={16} className="ml-2" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-slate-900/40 border-slate-700 hover:border-purple-500/50 transition-all hover:shadow-lg hover:shadow-purple-900/20 group">
            <CardContent className='p-8 h-full flex flex-col justify-between'>
              <div>
                <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center mb-6 text-purple-400">
                  <BarChart3 size={24} />
                </div>
                <h4 className='font-bold text-2xl mb-3 text-white group-hover:text-purple-400 transition-colors'>AI Poster Generator</h4>
                <p className="text-slate-400 leading-relaxed">Generates robust posters utilizing Java-based automation concepts effectively.</p>
              </div>
              <div className="mt-8 flex items-center text-sm font-semibold text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity">
                View Details <ExternalLink size={16} className="ml-2" />
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id='skills' className='max-w-6xl mx-auto px-6 py-20 text-center'>
        <h3 className='text-3xl md:text-4xl font-bold mb-10'>Core Skills</h3>
        <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
          {["Python", "Java", "C++", "SQL", "HTML", "Web Development", "Data Analytics", "Communication", "Teamwork"].map((skill) => (
            <span key={skill} className="px-6 py-3 bg-slate-800/80 border border-slate-700 rounded-xl text-slate-300 font-medium hover:text-white hover:border-slate-500 transition-colors cursor-default">
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section id='contact' className='max-w-6xl mx-auto px-6 py-20'>
        <Card className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 border-slate-700 text-center overflow-hidden">
          <CardContent className="p-12 relative">
            <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px]" />
            <h3 className='text-4xl font-bold mb-6 text-white relative z-10'>Let's Connect</h3>
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 text-slate-300 relative z-10">
              <a href="mailto:vanitha.b.2025.csbs@rajalakshmi.edu.in" className='flex items-center gap-3 hover:text-blue-400 transition-colors bg-slate-900/50 px-6 py-3 rounded-full border border-slate-700/50'>
                <Mail size={20} className="text-blue-400" /> vanitha.b.2025.csbs@rajalakshmi.edu.in
              </a>
              <span className="flex items-center gap-3 bg-slate-900/50 px-6 py-3 rounded-full border border-slate-700/50">
                Chennai, India
              </span>
            </div>
            </CardContent>
        </Card>
      </section>

      <footer className='py-8 text-center text-sm text-slate-500 border-t border-slate-800/50'>
        <p>© 2026 Vanitha B • Built with ambition and React</p>
      </footer>
    </div>
  );
}
