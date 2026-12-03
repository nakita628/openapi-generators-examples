import { Hono } from 'hono'
import { getHealthStatusHandler, getHealthDetailedHandler } from '../routes'

export const healthHandler = new Hono()
  .get(
    '/health/status',
    getHealthStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/health/detailed',
    getHealthDetailedHandler(async (c) => { throw new Error('Not implemented') }),
  )
