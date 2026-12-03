import { Hono } from 'hono'

export const webhooksHandler = new Hono().get('/webhooks/default/secret', (c) => { throw new Error('Not implemented') })
