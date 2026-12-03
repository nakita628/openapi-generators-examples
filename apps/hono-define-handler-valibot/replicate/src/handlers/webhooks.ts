import { Hono } from 'hono'
import { getWebhooksDefaultSecretHandler } from '../routes'

export const webhooksHandler = new Hono().get(
  '/webhooks/default/secret',
  getWebhooksDefaultSecretHandler(async (c) => { throw new Error('Not implemented') }),
)
