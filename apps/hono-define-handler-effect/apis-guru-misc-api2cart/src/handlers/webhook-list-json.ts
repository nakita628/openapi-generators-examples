import { Hono } from 'hono'
import { getWebhookListJsonHandler } from '../routes'

export const webhookListJsonHandler = new Hono().get(
  '/webhook.list.json',
  getWebhookListJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
