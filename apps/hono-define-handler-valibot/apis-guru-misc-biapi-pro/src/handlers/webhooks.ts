import { Hono } from 'hono'
import {
  getWebhooksHandler,
  postWebhooksHandler,
  deleteWebhooksHandler,
  getWebhooksAuthHandler,
  postWebhooksAuthHandler,
  deleteWebhooksAuthHandler,
  putWebhooksAuthIdAuthHandler,
  postWebhooksAuthIdAuthHandler,
  deleteWebhooksAuthIdAuthHandler,
  putWebhooksIdWebhookHandler,
  postWebhooksIdWebhookHandler,
  deleteWebhooksIdWebhookHandler,
  getWebhooksIdWebhookAddToDataHandler,
  postWebhooksIdWebhookAddToDataHandler,
  deleteWebhooksIdWebhookAddToDataHandler,
  getWebhooksIdWebhookAddToDataKeyHandler,
  postWebhooksIdWebhookAddToDataKeyHandler,
  deleteWebhooksIdWebhookAddToDataKeyHandler,
  getWebhooksIdWebhookLogsHandler,
} from '../routes'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    getWebhooksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks',
    postWebhooksHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhooks',
    deleteWebhooksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks/auth',
    getWebhooksAuthHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks/auth',
    postWebhooksAuthHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhooks/auth',
    deleteWebhooksAuthHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/webhooks/auth/:id_auth',
    putWebhooksAuthIdAuthHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks/auth/:id_auth',
    postWebhooksAuthIdAuthHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhooks/auth/:id_auth',
    deleteWebhooksAuthIdAuthHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/webhooks/:id_webhook',
    putWebhooksIdWebhookHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks/:id_webhook',
    postWebhooksIdWebhookHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhooks/:id_webhook',
    deleteWebhooksIdWebhookHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks/:id_webhook/add_to_data',
    getWebhooksIdWebhookAddToDataHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks/:id_webhook/add_to_data',
    postWebhooksIdWebhookAddToDataHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhooks/:id_webhook/add_to_data',
    deleteWebhooksIdWebhookAddToDataHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks/:id_webhook/add_to_data/:key',
    getWebhooksIdWebhookAddToDataKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks/:id_webhook/add_to_data/:key',
    postWebhooksIdWebhookAddToDataKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhooks/:id_webhook/add_to_data/:key',
    deleteWebhooksIdWebhookAddToDataKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks/:id_webhook/logs',
    getWebhooksIdWebhookLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
