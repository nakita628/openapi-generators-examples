import { Hono } from 'hono'

export const methodsHandler = new Hono()
  .get('/methods', (c) => { throw new Error('Not implemented') })
  .post('/methods/reload', (c) => { throw new Error('Not implemented') })
