import { Hono } from 'hono'
import { postEventsHandler } from '../routes'

export const eventsHandler = new Hono().post(
  '/events',
  postEventsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
