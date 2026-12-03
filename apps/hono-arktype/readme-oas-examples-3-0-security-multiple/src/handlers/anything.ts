import { Hono } from 'hono'

export const anythingHandler = new Hono()
  .post('/anything/and', (c) => { throw new Error('Not implemented') })
  .post('/anything/or', (c) => { throw new Error('Not implemented') })
  .post('/anything/and-or', (c) => { throw new Error('Not implemented') })
  .post('/anything/many-and-or', (c) => { throw new Error('Not implemented') })
