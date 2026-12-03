import { Hono } from 'hono'
import { getFeedV1CalendarLidarrIcsHandler } from '../routes'

export const feedHandler = new Hono().get(
  '/feed/v1/calendar/lidarr.ics',
  getFeedV1CalendarLidarrIcsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
