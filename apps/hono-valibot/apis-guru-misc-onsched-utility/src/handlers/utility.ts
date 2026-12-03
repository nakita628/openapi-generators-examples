import { Hono } from 'hono'

export const utilityHandler = new Hono()
  .get('/utility/v1/health/heartbeat', (c) => { throw new Error('Not implemented') })
  .get('/utility/v1/health/threadinfo', (c) => { throw new Error('Not implemented') })
