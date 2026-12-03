import { Hono } from 'hono'
import { getMetricsJsonHandler } from '../routes'

export const metricsJsonHandler = new Hono().get(
  '/metrics.json',
  getMetricsJsonHandler(async (c) => { throw new Error('Not implemented') }),
)
