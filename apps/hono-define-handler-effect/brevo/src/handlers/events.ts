import { Hono } from 'hono'
import { getEventsHandler, postEventsHandler, postEventsBatchHandler } from '../routes'

export const eventsHandler = new Hono()
  .get(
    '/events',
    getEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events',
    postEventsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events/batch',
    postEventsBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
