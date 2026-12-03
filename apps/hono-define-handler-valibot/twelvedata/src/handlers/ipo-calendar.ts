import { Hono } from 'hono'
import { getIpoCalendarHandler } from '../routes'

export const ipoCalendarHandler = new Hono().get(
  '/ipo_calendar',
  getIpoCalendarHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
