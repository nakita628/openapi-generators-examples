import { Hono } from 'hono'

export const webhooksHandler = new Hono()
  .post('/webhooks/svix', (c) => { throw new Error('Not implemented') })
  .delete('/webhooks/svix', (c) => { throw new Error('Not implemented') })
  .post('/webhooks/svix_url', (c) => { throw new Error('Not implemented') })
