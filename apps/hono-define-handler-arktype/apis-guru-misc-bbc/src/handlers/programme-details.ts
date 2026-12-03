import { Hono } from 'hono'
import { getProgrammeDetailsHandler } from '../routes'

export const programmeDetailsHandler = new Hono().get(
  '/programme_details',
  getProgrammeDetailsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
