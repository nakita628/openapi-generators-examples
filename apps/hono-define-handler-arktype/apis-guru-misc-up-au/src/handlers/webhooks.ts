import { Hono } from 'hono'
import {
  getWebhooksHandler,
  postWebhooksHandler,
  getWebhooksIdHandler,
  deleteWebhooksIdHandler,
  getWebhooksWebhookIdLogsHandler,
  postWebhooksWebhookIdPingHandler,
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
    '/webhooks/:id',
    getWebhooksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhooks/:id',
    deleteWebhooksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks/:webhookId/logs',
    getWebhooksWebhookIdLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks/:webhookId/ping',
    postWebhooksWebhookIdPingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
