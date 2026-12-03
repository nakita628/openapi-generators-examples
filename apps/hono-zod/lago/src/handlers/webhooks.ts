import { Hono } from 'hono'

export const webhooksHandler = new Hono()
  .get('/webhooks/public_key', (c) => { throw new Error('Not implemented') })
  .get('/webhooks/json_public_key', (c) => { throw new Error('Not implemented') })
