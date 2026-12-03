import { Hono } from 'hono'
import { getWebhooksPublicKeyHandler, getWebhooksJsonPublicKeyHandler } from '../routes'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks/public_key',
    getWebhooksPublicKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks/json_public_key',
    getWebhooksJsonPublicKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
