import { Hono } from 'hono'
import {
  getWebhooksHandler,
  postWebhooksHandler,
  getWebhooksWebhookIdHandler,
  deleteWebhooksWebhookIdHandler,
  patchWebhooksWebhookIdHandler,
  getWebhooksWebhookIdEventsHandler,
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
  .delete(
    '/webhooks/:webhookId',
    deleteWebhooksWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/webhooks/:webhookId',
    patchWebhooksWebhookIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks/:webhookId/events',
    getWebhooksWebhookIdEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
