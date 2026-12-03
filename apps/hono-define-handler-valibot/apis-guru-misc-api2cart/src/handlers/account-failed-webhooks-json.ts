import { Hono } from 'hono'
import { getAccountFailedWebhooksJsonHandler } from '../routes'

export const accountFailedWebhooksJsonHandler = new Hono().get(
  '/account.failed_webhooks.json',
  getAccountFailedWebhooksJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
