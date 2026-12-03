import { Hono } from 'hono'
import { postActionChangeMessageVisibilityBatchHandler } from '../routes'

export const actionChangeMessageVisibilityBatchHandler = new Hono().post(
  '/#Action=ChangeMessageVisibilityBatch',
  postActionChangeMessageVisibilityBatchHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
