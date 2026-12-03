import { Hono } from 'hono'
import { getCalendarDatesIndexHandler, getCalendarDatesExportIndexHandler } from '../routes'

export const calendarDatesHandler = new Hono()
  .get(
    '/calendar-dates/',
    getCalendarDatesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/calendar-dates/export/',
    getCalendarDatesExportIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
