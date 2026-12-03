import { Hono } from 'hono'
import { getFeedV3CalendarRadarrIcsHandler } from '../routes'

export const feedHandler = new Hono().get(
  '/feed/v3/calendar/radarr.ics',
  getFeedV3CalendarRadarrIcsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
