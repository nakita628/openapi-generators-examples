import { Hono } from 'hono'
import { getDevicesHandler } from '../routes'

export const devicesHandler = new Hono().get(
  '/devices',
  getDevicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
