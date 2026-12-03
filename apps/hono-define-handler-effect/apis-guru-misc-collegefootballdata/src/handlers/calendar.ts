import { Hono } from 'hono'
import { getCalendarHandler } from '../routes'

export const calendarHandler = new Hono().get(
  '/calendar',
  getCalendarHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
