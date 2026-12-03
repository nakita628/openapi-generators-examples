import { Hono } from 'hono'
import { getFeedV3CalendarSonarrIcsHandler } from '../routes'

export const feedHandler = new Hono().get(
  '/feed/v3/calendar/sonarr.ics',
  getFeedV3CalendarSonarrIcsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
