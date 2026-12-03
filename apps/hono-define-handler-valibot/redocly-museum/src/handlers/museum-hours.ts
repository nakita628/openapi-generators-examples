import { Hono } from 'hono'
import { getMuseumHoursHandler } from '../routes'

export const museumHoursHandler = new Hono().get(
  '/museum-hours',
  getMuseumHoursHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
