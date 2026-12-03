import { Hono } from 'hono'
import { postBatchUsageEventsHandler } from '../routes'

export const batchHandler = new Hono().post(
  '/batch/usage_events',
  postBatchUsageEventsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
