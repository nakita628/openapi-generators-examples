import { Hono } from 'hono'
import { getEventIdsHandler } from '../routes'

export const eventIdsHandler = new Hono().get(
  '/event_ids',
  getEventIdsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
