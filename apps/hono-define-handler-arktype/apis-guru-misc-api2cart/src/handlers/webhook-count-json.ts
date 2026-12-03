import { Hono } from 'hono'
import { getWebhookCountJsonHandler } from '../routes'

export const webhookCountJsonHandler = new Hono().get(
  '/webhook.count.json',
  getWebhookCountJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
