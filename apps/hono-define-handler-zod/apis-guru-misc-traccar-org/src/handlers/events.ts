import { Hono } from 'hono'
import { getEventsIdHandler } from '../routes'

export const eventsHandler = new Hono().get(
  '/events/:id',
  getEventsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
