import { Hono } from 'hono'
import { postBatchHandler } from '../routes'

export const batchHandler = new Hono().post(
  '/batch',
  postBatchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
