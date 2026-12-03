import { Hono } from 'hono'

export const testHandler = new Hono()
  .post('/test/sync', (c) => { throw new Error('Not implemented') })
  .post('/test/webhooks', (c) => { throw new Error('Not implemented') })
