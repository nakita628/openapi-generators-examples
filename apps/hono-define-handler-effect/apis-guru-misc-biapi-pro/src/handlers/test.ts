import { Hono } from 'hono'
import { postTestSyncHandler, postTestWebhooksHandler } from '../routes'

export const testHandler = new Hono()
  .post(
    '/test/sync',
    postTestSyncHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/test/webhooks',
    postTestWebhooksHandler(async (c) => { throw new Error('Not implemented') }),
  )
