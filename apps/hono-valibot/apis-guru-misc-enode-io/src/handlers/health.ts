import { Hono } from 'hono'

export const healthHandler = new Hono()
  .get('/health/ready', (c) => { throw new Error('Not implemented') })
  .get('/health/vendors', (c) => { throw new Error('Not implemented') })
