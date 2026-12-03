import { Hono } from 'hono'
import { getZoneHandler } from '../routes'

export const zoneHandler = new Hono().get(
  '/zone',
  getZoneHandler(async (c) => { throw new Error('Not implemented') }),
)
