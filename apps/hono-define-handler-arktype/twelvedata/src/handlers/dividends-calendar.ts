import { Hono } from 'hono'
import { getDividendsCalendarHandler } from '../routes'

export const dividendsCalendarHandler = new Hono().get(
  '/dividends_calendar',
  getDividendsCalendarHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
