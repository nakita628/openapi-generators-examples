import { Hono } from 'hono'
import {
  getWebhooksWebhookIdHandler,
  postWebhooksWebhookIdHandler,
  deleteWebhooksWebhookIdHandler,
} from '../routes'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks/:webhookId',
    getWebhooksWebhookIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks/:webhookId',
    postWebhooksWebhookIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhooks/:webhookId',
    deleteWebhooksWebhookIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
