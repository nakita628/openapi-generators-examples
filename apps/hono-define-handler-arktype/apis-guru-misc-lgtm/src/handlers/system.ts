import { Hono } from 'hono'
import {
  getSystemHealthHandler,
  getSystemMetricsHandler,
  getSystemMetricsMetricIdHandler,
} from '../routes'

export const systemHandler = new Hono()
  .get(
    '/system/health',
    getSystemHealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/system/metrics',
    getSystemMetricsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/system/metrics/:metric-id',
    getSystemMetricsMetricIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
