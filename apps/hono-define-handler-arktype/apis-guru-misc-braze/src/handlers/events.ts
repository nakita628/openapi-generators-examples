import { Hono } from 'hono'
import { getEventsDataSeriesHandler, getEventsListHandler } from '../routes'

export const eventsHandler = new Hono()
  .get(
    '/events/data_series',
    getEventsDataSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/list',
    getEventsListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
