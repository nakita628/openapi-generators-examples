import { Hono } from 'hono'
import {
  getWebhooksHandler,
  postWebhooksHandler,
  getWebhooksWebhookGidHandler,
  putWebhooksWebhookGidHandler,
  deleteWebhooksWebhookGidHandler,
} from '../routes'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    getWebhooksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks',
    postWebhooksHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks/:webhook_gid',
    getWebhooksWebhookGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/webhooks/:webhook_gid',
    putWebhooksWebhookGidHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhooks/:webhook_gid',
    deleteWebhooksWebhookGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
