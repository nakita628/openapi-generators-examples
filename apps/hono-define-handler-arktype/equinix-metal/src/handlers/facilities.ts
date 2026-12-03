import { Hono } from 'hono'
import { getFacilitiesHandler } from '../routes'

export const facilitiesHandler = new Hono().get(
  '/facilities',
  getFacilitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
