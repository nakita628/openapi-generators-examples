import { Hono } from 'hono'
import { postActionWebhookFailuresIdRetryHandler } from '../routes'

export const actionWebhookFailuresHandler = new Hono().post(
  '/action_webhook_failures/:id/retry',
  postActionWebhookFailuresIdRetryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
