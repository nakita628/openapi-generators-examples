import { Hono } from 'hono'
import { postStripeWebhookHandler } from '../routes'

export const stripeHandler = new Hono().post(
  '/stripe/webhook',
  postStripeWebhookHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
