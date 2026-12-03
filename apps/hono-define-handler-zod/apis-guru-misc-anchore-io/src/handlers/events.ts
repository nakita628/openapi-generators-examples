import { Hono } from 'hono'
import {
  getEventsHandler,
  deleteEventsHandler,
  getEventsEventIdHandler,
  deleteEventsEventIdHandler,
} from '../routes'

export const eventsHandler = new Hono()
  .get(
    '/events',
    getEventsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/events',
    deleteEventsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/:eventId',
    getEventsEventIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/events/:eventId',
    deleteEventsEventIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
