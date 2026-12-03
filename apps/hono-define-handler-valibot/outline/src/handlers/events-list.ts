import { Hono } from 'hono'
import { postEventsListHandler } from '../routes'

export const eventsListHandler = new Hono().post(
  '/events.list',
  postEventsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
