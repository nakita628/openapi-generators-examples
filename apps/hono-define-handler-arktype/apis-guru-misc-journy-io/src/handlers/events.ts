import { Hono } from 'hono'
import { getEventsHandler, postEventsHandler } from '../routes'

export const eventsHandler = new Hono()
  .get(
    '/events',
    getEventsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events',
    postEventsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
