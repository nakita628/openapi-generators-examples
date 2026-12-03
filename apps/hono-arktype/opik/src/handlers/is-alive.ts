import { Hono } from 'hono'

export const isAliveHandler = new Hono()
  .get('/is-alive/ping', (c) => { throw new Error('Not implemented') })
  .get('/is-alive/ver', (c) => { throw new Error('Not implemented') })
