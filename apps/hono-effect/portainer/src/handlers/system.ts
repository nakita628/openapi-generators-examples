import { Hono } from 'hono'

export const systemHandler = new Hono()
  .get('/system/info', (c) => { throw new Error('Not implemented') })
  .get('/system/nodes', (c) => { throw new Error('Not implemented') })
  .get('/system/status', (c) => { throw new Error('Not implemented') })
  .post('/system/upgrade', (c) => { throw new Error('Not implemented') })
  .get('/system/version', (c) => { throw new Error('Not implemented') })
