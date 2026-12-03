import { Hono } from 'hono'
import { getEventsHandler, getEventsIdHandler } from '../routes'

export const eventsHandler = new Hono()
  .get(
    '/events',
    getEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/:id',
    getEventsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
