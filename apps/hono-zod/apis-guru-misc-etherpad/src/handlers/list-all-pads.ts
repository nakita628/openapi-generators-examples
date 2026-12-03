import { Hono } from 'hono'

export const listAllPadsHandler = new Hono()
  .get('/listAllPads', (c) => { throw new Error('Not implemented') })
  .post('/listAllPads', (c) => { throw new Error('Not implemented') })
