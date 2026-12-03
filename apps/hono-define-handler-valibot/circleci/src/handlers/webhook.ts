import { Hono } from 'hono'
import {
  getWebhookHandler,
  postWebhookHandler,
  getWebhookWebhookIdHandler,
  putWebhookWebhookIdHandler,
  deleteWebhookWebhookIdHandler,
} from '../routes'

export const webhookHandler = new Hono()
  .get(
    '/webhook',
    getWebhookHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhook',
    postWebhookHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhook/:webhook_id',
    getWebhookWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/webhook/:webhook_id',
    putWebhookWebhookIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhook/:webhook_id',
    deleteWebhookWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
