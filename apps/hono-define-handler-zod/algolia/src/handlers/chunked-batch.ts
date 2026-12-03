import { Hono } from 'hono'
import { getChunkedBatchHandler } from '../routes'

export const chunkedBatchHandler = new Hono().get(
  '/chunkedBatch',
  getChunkedBatchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
