import { Hono } from 'hono'
import { getSplitsCalendarHandler } from '../routes'

export const splitsCalendarHandler = new Hono().get(
  '/splits_calendar',
  getSplitsCalendarHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
