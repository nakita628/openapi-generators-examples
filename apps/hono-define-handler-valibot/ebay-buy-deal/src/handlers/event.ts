import { Hono } from 'hono'
import { getEventHandler, getEventEventIdHandler } from '../routes'

export const eventHandler = new Hono()
  .get(
    '/event',
    getEventHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/event/:event_id',
    getEventEventIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
