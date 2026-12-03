import { Hono } from 'hono'
import {
  getWebhooksHandler,
  postWebhooksHandler,
  getWebhooksWebhookIdHandler,
  putWebhooksWebhookIdHandler,
  deleteWebhooksWebhookIdHandler,
  postWebhooksWebhookIdDisableHandler,
  postWebhooksWebhookIdEnableHandler,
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
    '/webhooks/:webhookId',
    getWebhooksWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/webhooks/:webhookId',
    putWebhooksWebhookIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhooks/:webhookId',
    deleteWebhooksWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks/:webhookId/disable',
    postWebhooksWebhookIdDisableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks/:webhookId/enable',
    postWebhooksWebhookIdEnableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
