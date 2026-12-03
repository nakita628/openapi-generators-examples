import { Hono } from 'hono'
import { getEventsHandler, optionsEventsHandler } from '../routes'

export const eventsHandler = new Hono()
  .get(
    '/events',
    getEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/events',
    optionsEventsHandler(async (c) => { throw new Error('Not implemented') }),
  )
