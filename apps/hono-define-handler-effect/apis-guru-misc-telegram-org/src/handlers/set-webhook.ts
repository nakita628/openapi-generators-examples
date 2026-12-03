import { Hono } from 'hono'
import { postSetWebhookHandler } from '../routes'

export const setWebhookHandler = new Hono().post(
  '/setWebhook',
  postSetWebhookHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
