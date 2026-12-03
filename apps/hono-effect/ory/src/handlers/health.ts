import { Hono } from 'hono'

export const healthHandler = new Hono()
  .get('/health/alive', (c) => { throw new Error('Not implemented') })
  .get('/health/ready', (c) => { throw new Error('Not implemented') })
