import { Hono } from 'hono'

export const checkTokenHandler = new Hono()
  .get('/checkToken', (c) => { throw new Error('Not implemented') })
  .post('/checkToken', (c) => { throw new Error('Not implemented') })
