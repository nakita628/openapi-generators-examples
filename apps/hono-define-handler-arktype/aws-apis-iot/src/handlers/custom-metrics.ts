import { Hono } from 'hono'
import { getCustomMetricsHandler } from '../routes'

export const customMetricsHandler = new Hono().get(
  '/custom-metrics',
  getCustomMetricsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
