import { Hono } from 'hono'
import { getLocationsHandler } from '../routes'

export const locationsHandler = new Hono().get(
  '/locations',
  getLocationsHandler(async (c) => { throw new Error('Not implemented') }),
)
