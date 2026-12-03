import { Hono } from 'hono'
import {
  postWebhooksIndexHandler,
  getWebhooksIdHandler,
  putWebhooksIdHandler,
  deleteWebhooksIdHandler,
  getWebhooksIdFieldHandler,
} from '../routes'

export const webhooksHandler = new Hono()
  .post(
    '/webhooks/',
    postWebhooksIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks/:id',
    getWebhooksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/webhooks/:id',
    putWebhooksIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhooks/:id',
    deleteWebhooksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks/:id/:field',
    getWebhooksIdFieldHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
