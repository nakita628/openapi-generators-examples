import { Hono } from 'hono'
import { getEventsHandler, getEventsEventIdHandler } from '../routes'

export const eventsHandler = new Hono()
  .get(
    '/events',
    getEventsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/:event-id',
    getEventsEventIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
