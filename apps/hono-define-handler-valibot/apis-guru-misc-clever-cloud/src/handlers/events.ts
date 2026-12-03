import { Hono } from 'hono'
import { getEventsEventSocketHandler } from '../routes'

export const eventsHandler = new Hono().get(
  '/events/event-socket',
  getEventsEventSocketHandler(async (c) => { throw new Error('Not implemented') }),
)
