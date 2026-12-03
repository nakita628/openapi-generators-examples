import { Hono } from 'hono'
import { postWebhookSubscriptionsCreateHandler } from '../routes'

export const webhookSubscriptionsCreateHandler = new Hono().post(
  '/webhookSubscriptions.create',
  postWebhookSubscriptionsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
