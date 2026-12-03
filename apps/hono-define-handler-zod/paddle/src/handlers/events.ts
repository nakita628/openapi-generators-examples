import { Hono } from 'hono'
import { getEventsHandler } from '../routes'

export const eventsHandler = new Hono().get(
  '/events',
  getEventsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
