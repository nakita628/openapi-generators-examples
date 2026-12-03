import { Hono } from 'hono'

export const aboutHandler = new Hono()
  .get('/about/release_notes', (c) => { throw new Error('Not implemented') })
  .get('/about/version', (c) => { throw new Error('Not implemented') })
