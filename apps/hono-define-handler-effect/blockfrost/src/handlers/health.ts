import { Hono } from 'hono'
import { getHealthHandler, getHealthClockHandler } from '../routes'

export const healthHandler = new Hono()
  .get(
    '/health',
    getHealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/health/clock',
    getHealthClockHandler(async (c) => { throw new Error('Not implemented') }),
  )
