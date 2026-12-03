import { Hono } from 'hono'
import { postWebhookSubscriptionsDeleteHandler } from '../routes'

export const webhookSubscriptionsDeleteHandler = new Hono().post(
  '/webhookSubscriptions.delete',
  postWebhookSubscriptionsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
