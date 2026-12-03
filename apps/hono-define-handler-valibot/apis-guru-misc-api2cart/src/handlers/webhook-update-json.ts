import { Hono } from 'hono'
import { putWebhookUpdateJsonHandler } from '../routes'

export const webhookUpdateJsonHandler = new Hono().put(
  '/webhook.update.json',
  putWebhookUpdateJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
