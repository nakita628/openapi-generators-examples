import { Hono } from 'hono'

export const createGroupHandler = new Hono()
  .get('/createGroup', (c) => { throw new Error('Not implemented') })
  .post('/createGroup', (c) => { throw new Error('Not implemented') })
