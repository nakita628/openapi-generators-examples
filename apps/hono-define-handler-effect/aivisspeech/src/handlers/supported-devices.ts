import { Hono } from 'hono'
import { getSupportedDevicesHandler } from '../routes'

export const supportedDevicesHandler = new Hono().get(
  '/supported_devices',
  getSupportedDevicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
