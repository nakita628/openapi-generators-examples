import { Hono } from 'hono'
import { postWebhookCreateJsonHandler } from '../routes'

export const webhookCreateJsonHandler = new Hono().post(
  '/webhook.create.json',
  postWebhookCreateJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
