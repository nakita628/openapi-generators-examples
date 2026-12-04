import { Hono } from 'hono'
import { getFeedV1CalendarReadarrIcsHandler } from '../routes'

export const feedHandler = new Hono().get(
  '/feed/v1/calendar/readarr.ics',
  getFeedV1CalendarReadarrIcsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
