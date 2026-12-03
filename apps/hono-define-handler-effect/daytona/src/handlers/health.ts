import { Hono } from 'hono'
import { getHealthHandler, getHealthReadyHandler } from '../routes'

export const healthHandler = new Hono()
  .get(
    '/health',
    getHealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/health/ready',
    getHealthReadyHandler(async (c) => { throw new Error('Not implemented') }),
  )
