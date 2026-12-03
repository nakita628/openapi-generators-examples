import { Hono } from 'hono'
import { getMetricsHandler, getMetricsEndpointsHandler } from '../routes'

export const metricsHandler = new Hono()
  .get(
    '/metrics',
    getMetricsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/endpoints',
    getMetricsEndpointsHandler(async (c) => { throw new Error('Not implemented') }),
  )
