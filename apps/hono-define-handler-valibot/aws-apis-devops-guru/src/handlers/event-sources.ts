import { Hono } from 'hono'
import { putEventSourcesHandler, postEventSourcesHandler } from '../routes'

export const eventSourcesHandler = new Hono()
  .put(
    '/event-sources',
    putEventSourcesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/event-sources',
    postEventSourcesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
