import { Hono } from 'hono'
import { getEventsHandler, getEventsEventIdHandler } from '../routes'

export const eventsHandler = new Hono()
  .get(
    '/events',
    getEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/:event_id',
    getEventsEventIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
