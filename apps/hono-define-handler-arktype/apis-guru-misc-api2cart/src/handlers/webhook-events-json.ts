import { Hono } from 'hono'
import { getWebhookEventsJsonHandler } from '../routes'

export const webhookEventsJsonHandler = new Hono().get(
  '/webhook.events.json',
  getWebhookEventsJsonHandler(async (c) => { throw new Error('Not implemented') }),
)
