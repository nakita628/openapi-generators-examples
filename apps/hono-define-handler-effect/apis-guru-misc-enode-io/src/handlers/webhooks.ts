import { Hono } from 'hono'
import { putWebhooksFirehoseHandler, postWebhooksFirehoseTestHandler } from '../routes'

export const webhooksHandler = new Hono()
  .put(
    '/webhooks/firehose',
    putWebhooksFirehoseHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks/firehose/test',
    postWebhooksFirehoseTestHandler(async (c) => { throw new Error('Not implemented') }),
  )
