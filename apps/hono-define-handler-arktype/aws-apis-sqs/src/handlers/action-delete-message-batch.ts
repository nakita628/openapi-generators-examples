import { Hono } from 'hono'
import { postActionDeleteMessageBatchHandler } from '../routes'

export const actionDeleteMessageBatchHandler = new Hono().post(
  '/#Action=DeleteMessageBatch',
  postActionDeleteMessageBatchHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
