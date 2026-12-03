import { Hono } from 'hono'
import { getActionPublishBatchHandler, postActionPublishBatchHandler } from '../routes'

export const actionPublishBatchHandler = new Hono()
  .get(
    '/#Action=PublishBatch',
    getActionPublishBatchHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=PublishBatch',
    postActionPublishBatchHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
