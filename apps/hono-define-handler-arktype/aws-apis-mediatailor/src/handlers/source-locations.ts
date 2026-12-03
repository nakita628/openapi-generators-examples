import { Hono } from 'hono'
import { getSourceLocationsHandler } from '../routes'

export const sourceLocationsHandler = new Hono().get(
  '/sourceLocations',
  getSourceLocationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
