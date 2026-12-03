import { Hono } from 'hono'

export const publicHandler = new Hono()
  .get('/public/config', (c) => { throw new Error('Not implemented') })
  .get('/public/config/defaults', (c) => { throw new Error('Not implemented') })
