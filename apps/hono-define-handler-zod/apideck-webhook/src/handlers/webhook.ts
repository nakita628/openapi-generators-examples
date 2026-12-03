import { Hono } from 'hono'
import {
  getWebhookLogsHandler,
  postWebhookWIdServiceIdHandler,
  getWebhookWebhooksHandler,
  postWebhookWebhooksHandler,
  getWebhookWebhooksIdHandler,
  deleteWebhookWebhooksIdHandler,
  patchWebhookWebhooksIdHandler,
  postWebhookWebhooksIdExecuteServiceIdHandler,
  postWebhookWebhooksIdXServiceIdHandler,
} from '../routes'

export const webhookHandler = new Hono()
  .get(
    '/webhook/logs',
    getWebhookLogsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhook/w/:id/:serviceId',
    postWebhookWIdServiceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhook/webhooks',
    getWebhookWebhooksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhook/webhooks',
    postWebhookWebhooksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhook/webhooks/:id',
    getWebhookWebhooksIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhook/webhooks/:id',
    deleteWebhookWebhooksIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/webhook/webhooks/:id',
    patchWebhookWebhooksIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhook/webhooks/:id/execute/:serviceId',
    postWebhookWebhooksIdExecuteServiceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhook/webhooks/:id/x/:serviceId',
    postWebhookWebhooksIdXServiceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
