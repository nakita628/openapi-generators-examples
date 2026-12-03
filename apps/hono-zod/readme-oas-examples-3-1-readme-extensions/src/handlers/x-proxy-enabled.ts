import { Hono } from 'hono'

export const xProxyEnabledHandler = new Hono()
  .post('/x-proxy-enabled', (c) => { throw new Error('Not implemented') })
  .patch('/x-proxy-enabled', (c) => { throw new Error('Not implemented') })
