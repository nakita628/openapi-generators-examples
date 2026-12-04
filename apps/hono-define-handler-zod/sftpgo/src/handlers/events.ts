import { Hono } from 'hono'
import { getEventsFsHandler, getEventsProviderHandler, getEventsLogsHandler } from '../routes'

export const eventsHandler = new Hono()
  .get(
    '/events/fs',
    getEventsFsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/provider',
    getEventsProviderHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/logs',
    getEventsLogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
