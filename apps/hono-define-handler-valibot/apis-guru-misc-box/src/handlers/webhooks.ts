import { Hono } from 'hono'
import {
  getWebhooksHandler,
  postWebhooksHandler,
  getWebhooksWebhookIdHandler,
  putWebhooksWebhookIdHandler,
  deleteWebhooksWebhookIdHandler,
} from '../routes'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    getWebhooksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks',
    postWebhooksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks/:webhook_id',
    getWebhooksWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/webhooks/:webhook_id',
    putWebhooksWebhookIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhooks/:webhook_id',
    deleteWebhooksWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
