import { Hono } from 'hono'
import { getHealthAliveHandler, getHealthReadyHandler } from '../routes'

export const healthHandler = new Hono()
  .get(
    '/health/alive',
    getHealthAliveHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/health/ready',
    getHealthReadyHandler(async (c) => { throw new Error('Not implemented') }),
  )
