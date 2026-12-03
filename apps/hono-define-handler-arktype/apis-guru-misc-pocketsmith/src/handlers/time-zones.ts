import { Hono } from 'hono'
import { getTimeZonesHandler } from '../routes'

export const timeZonesHandler = new Hono().get(
  '/time_zones',
  getTimeZonesHandler(async (c) => { throw new Error('Not implemented') }),
)
