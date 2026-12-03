import { Hono } from 'hono'
import { getWebhookHandler, postWebhookHandler, deleteWebhookHandler } from '../routes'

export const webhookHandler = new Hono()
  .get(
    '/webhook',
    getWebhookHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhook',
    postWebhookHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhook',
    deleteWebhookHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
