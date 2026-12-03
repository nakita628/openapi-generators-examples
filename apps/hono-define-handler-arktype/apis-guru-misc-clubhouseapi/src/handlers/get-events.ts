import { Hono } from 'hono'
import { getGetEventsHandler } from '../routes'

export const getEventsHandler = new Hono().get(
  '/get_events',
  getGetEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
