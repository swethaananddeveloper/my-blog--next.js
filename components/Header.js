import React from 'react'

export default function Header (){
  return <header className='bg-white shadow-lg'>
<div className='container mx-auto px-4 py-6 flex justify-between items-center'>
    <img src="next.svg" />
    <nav className='space-x-4'>
        <a href='#'>Home</a>
        <a href='#'>About</a>
        <a href='#'>Contact</a>
    </nav>
    </div>
   </header>
}
