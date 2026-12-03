import { Hono } from 'hono'
import { deleteWebhookDeleteJsonHandler } from '../routes'

export const webhookDeleteJsonHandler = new Hono().delete(
  '/webhook.delete.json',
  deleteWebhookDeleteJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
