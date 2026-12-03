import { Hono } from 'hono'
import { getEventsHandler, deleteEventsHandler } from '../routes'

export const eventsHandler = new Hono()
  .get(
    '/events',
    getEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/events',
    deleteEventsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
