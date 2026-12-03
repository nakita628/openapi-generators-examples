import { Hono } from 'hono'

export const serverHandler = new Hono()
  .get('/server/info', (c) => { throw new Error('Not implemented') })
  .get('/server/ping', (c) => { throw new Error('Not implemented') })
