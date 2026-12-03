import { Hono } from 'hono'
import { postWebhookSubscriptionsUpdateHandler } from '../routes'

export const webhookSubscriptionsUpdateHandler = new Hono().post(
  '/webhookSubscriptions.update',
  postWebhookSubscriptionsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
