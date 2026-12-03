import { Hono } from 'hono'
import { getCallEventsHandler } from '../routes'

export const callEventsHandler = new Hono().get(
  '/call_events',
  getCallEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
