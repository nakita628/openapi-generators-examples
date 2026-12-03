import { Hono } from 'hono'

export const xHeadersHandler = new Hono()
  .post('/x-headers', (c) => { throw new Error('Not implemented') })
  .patch('/x-headers', (c) => { throw new Error('Not implemented') })
