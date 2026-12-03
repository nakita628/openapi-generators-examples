import { Hono } from 'hono'
import { postWebhookSubscriptionsListHandler } from '../routes'

export const webhookSubscriptionsListHandler = new Hono().post(
  '/webhookSubscriptions.list',
  postWebhookSubscriptionsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
