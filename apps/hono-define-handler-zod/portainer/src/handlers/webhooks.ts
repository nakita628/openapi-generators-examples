import { Hono } from 'hono'
import {
  getWebhooksHandler,
  postWebhooksHandler,
  putWebhooksIdHandler,
  postWebhooksIdHandler,
  deleteWebhooksIdHandler,
} from '../routes'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    getWebhooksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks',
    postWebhooksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/webhooks/:id',
    putWebhooksIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks/:id',
    postWebhooksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhooks/:id',
    deleteWebhooksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
