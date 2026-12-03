import { Hono } from 'hono'
import { getEventItemHandler } from '../routes'

export const eventItemHandler = new Hono().get(
  '/event_item',
  getEventItemHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
