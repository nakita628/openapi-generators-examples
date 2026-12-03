import { Hono } from 'hono'
import { postWebhookTestsHandler } from '../routes'

export const webhookTestsHandler = new Hono().post(
  '/webhook_tests',
  postWebhookTestsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
