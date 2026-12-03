import { Hono } from 'hono'
import {
  getWebhooksIndexHandler,
  postWebhooksIndexHandler,
  getWebhooksIdIndexHandler,
  putWebhooksIdIndexHandler,
  deleteWebhooksIdIndexHandler,
  patchWebhooksIdIndexHandler,
  postWebhooksIdActiveIndexHandler,
  postWebhooksIdInactiveIndexHandler,
} from '../routes'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks/',
    getWebhooksIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks/',
    postWebhooksIndexHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks/:id/',
    getWebhooksIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/webhooks/:id/',
    putWebhooksIdIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhooks/:id/',
    deleteWebhooksIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/webhooks/:id/',
    patchWebhooksIdIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks/:id/active/',
    postWebhooksIdActiveIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks/:id/inactive/',
    postWebhooksIdInactiveIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
