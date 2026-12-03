import { Hono } from 'hono'
import { getDevicesStatsHandler } from '../routes'

export const devicesHandler = new Hono().get(
  '/devices/stats',
  getDevicesStatsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
