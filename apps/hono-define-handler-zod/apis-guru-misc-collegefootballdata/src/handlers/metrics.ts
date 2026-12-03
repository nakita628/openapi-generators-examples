import { Hono } from 'hono'
import { getMetricsWpHandler, getMetricsWpPregameHandler } from '../routes'

export const metricsHandler = new Hono()
  .get(
    '/metrics/wp',
    getMetricsWpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/wp/pregame',
    getMetricsWpPregameHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
