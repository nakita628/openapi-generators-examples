import { Hono } from 'hono'
import { postDeleteWebhookHandler } from '../routes'

export const deleteWebhookHandler = new Hono().post(
  '/deleteWebhook',
  postDeleteWebhookHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
