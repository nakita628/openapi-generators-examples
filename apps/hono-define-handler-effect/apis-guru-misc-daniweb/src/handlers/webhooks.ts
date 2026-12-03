import { Hono } from 'hono'
import { getWebhooksHandler, postWebhooksHandler, deleteWebhooksIDHandler } from '../routes'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    getWebhooksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks',
    postWebhooksHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhooks/:ID',
    deleteWebhooksIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
