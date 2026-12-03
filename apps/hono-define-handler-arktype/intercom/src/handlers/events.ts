import { Hono } from 'hono'
import { getEventsHandler, postEventsHandler, postEventsSummariesHandler } from '../routes'

export const eventsHandler = new Hono()
  .get(
    '/events',
    getEventsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events',
    postEventsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events/summaries',
    postEventsSummariesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
