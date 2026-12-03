import { Hono } from 'hono'
import {
  postWebhooksHandler,
  putWebhooksIndexHandler,
  getWebhooksIdWebhookHandler,
  putWebhooksIdWebhookHandler,
  deleteWebhooksIdWebhookHandler,
  putWebhooksIdWebhookActiveHandler,
  putWebhooksIdWebhookCallbackURLHandler,
  putWebhooksIdWebhookDescriptionHandler,
  putWebhooksIdWebhookIdModelHandler,
  getWebhooksIdWebhookFieldHandler,
} from '../routes'

export const webhooksHandler = new Hono()
  .post(
    '/webhooks',
    postWebhooksHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/webhooks/',
    putWebhooksIndexHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks/:idWebhook',
    getWebhooksIdWebhookHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/webhooks/:idWebhook',
    putWebhooksIdWebhookHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhooks/:idWebhook',
    deleteWebhooksIdWebhookHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/webhooks/:idWebhook/active',
    putWebhooksIdWebhookActiveHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/webhooks/:idWebhook/callbackURL',
    putWebhooksIdWebhookCallbackURLHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/webhooks/:idWebhook/description',
    putWebhooksIdWebhookDescriptionHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/webhooks/:idWebhook/idModel',
    putWebhooksIdWebhookIdModelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks/:idWebhook/:field',
    getWebhooksIdWebhookFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
