import { Hono } from 'hono'
import { postWebhooksHandler } from '../routes'

export const webhooksHandler = new Hono().post(
  '/webhooks',
  postWebhooksHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
