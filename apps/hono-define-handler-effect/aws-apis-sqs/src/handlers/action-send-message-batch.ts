import { Hono } from 'hono'
import { postActionSendMessageBatchHandler } from '../routes'

export const actionSendMessageBatchHandler = new Hono().post(
  '/#Action=SendMessageBatch',
  postActionSendMessageBatchHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
