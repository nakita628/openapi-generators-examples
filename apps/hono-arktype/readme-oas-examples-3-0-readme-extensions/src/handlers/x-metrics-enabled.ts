import { Hono } from 'hono'

export const xMetricsEnabledHandler = new Hono()
  .post('/x-metrics-enabled', (c) => { throw new Error('Not implemented') })
  .patch('/x-metrics-enabled', (c) => { throw new Error('Not implemented') })
