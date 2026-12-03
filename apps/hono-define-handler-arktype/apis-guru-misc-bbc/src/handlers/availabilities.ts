import { Hono } from 'hono'
import { getAvailabilitiesHandler } from '../routes'

export const availabilitiesHandler = new Hono().get(
  '/availabilities',
  getAvailabilitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
