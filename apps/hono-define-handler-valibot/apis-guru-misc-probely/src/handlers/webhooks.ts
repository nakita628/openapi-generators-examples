import { Hono } from 'hono'
import {
  getWebhooksIndexHandler,
  postWebhooksIndexHandler,
  getWebhooksIdIndexHandler,
  putWebhooksIdIndexHandler,
  deleteWebhooksIdIndexHandler,
  patchWebhooksIdIndexHandler,
} from '../routes'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks/',
    getWebhooksIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks/',
    postWebhooksIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks/:id/',
    getWebhooksIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/webhooks/:id/',
    putWebhooksIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhooks/:id/',
    deleteWebhooksIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/webhooks/:id/',
    patchWebhooksIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
