import { Hono } from 'hono'

export const metricsHandler = new Hono()
  .get('/metrics', (c) => { throw new Error('Not implemented') })
  .get('/metrics/endpoints', (c) => { throw new Error('Not implemented') })
