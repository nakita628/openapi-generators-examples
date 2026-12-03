import { Hono } from 'hono'

export const certificatesHandler = new Hono()
  .post('/certificates/external', (c) => { throw new Error('Not implemented') })
  .get('/certificates/external/ca', (c) => { throw new Error('Not implemented') })
  .get('/certificates/webhooks/ca', (c) => { throw new Error('Not implemented') })
  .post('/certificates/webhooks/ca', (c) => { throw new Error('Not implemented') })
  .delete('/certificates/webhooks/ca', (c) => { throw new Error('Not implemented') })
