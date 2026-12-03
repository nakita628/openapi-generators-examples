import { Hono } from 'hono'

export const brandingHandler = new Hono()
  .get('/Branding/Configuration', (c) => { throw new Error('Not implemented') })
  .get('/Branding/Css', (c) => { throw new Error('Not implemented') })
  .get('/Branding/Css.css', (c) => { throw new Error('Not implemented') })
