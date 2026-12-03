import { Hono } from 'hono'
import { postUsageEventsHandler } from '../routes'

export const usageEventsHandler = new Hono().post(
  '/usage_events',
  postUsageEventsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
