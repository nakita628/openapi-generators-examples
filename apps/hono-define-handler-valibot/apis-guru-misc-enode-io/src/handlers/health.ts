import { Hono } from 'hono'
import { getHealthReadyHandler, getHealthVendorsHandler } from '../routes'

export const healthHandler = new Hono()
  .get(
    '/health/ready',
    getHealthReadyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/health/vendors',
    getHealthVendorsHandler(async (c) => { throw new Error('Not implemented') }),
  )
