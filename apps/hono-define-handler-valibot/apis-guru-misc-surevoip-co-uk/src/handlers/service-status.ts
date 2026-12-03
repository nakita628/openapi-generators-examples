import { Hono } from 'hono'
import { getServiceStatusHandler } from '../routes'

export const serviceStatusHandler = new Hono().get(
  '/service-status',
  getServiceStatusHandler(async (c) => { throw new Error('Not implemented') }),
)
