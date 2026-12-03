import { Hono } from 'hono'
import { getMetricsHandler } from '../routes'

export const metricsHandler = new Hono().get(
  '/metrics',
  getMetricsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
