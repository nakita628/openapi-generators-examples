import { Hono } from 'hono'
import { getEventsEventIdHandler } from '../routes'

export const eventsHandler = new Hono().get(
  '/events/:eventId',
  getEventsEventIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
