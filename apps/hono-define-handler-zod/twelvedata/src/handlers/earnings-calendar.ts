import { Hono } from 'hono'
import { getEarningsCalendarHandler } from '../routes'

export const earningsCalendarHandler = new Hono().get(
  '/earnings_calendar',
  getEarningsCalendarHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
