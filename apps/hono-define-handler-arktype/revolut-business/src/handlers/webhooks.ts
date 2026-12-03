import { Hono } from 'hono'
import {
  getWebhooksHandler,
  postWebhooksHandler,
  getWebhooksWebhookIdHandler,
  deleteWebhooksWebhookIdHandler,
  patchWebhooksWebhookIdHandler,
  postWebhooksWebhookIdRotateSigningSecretHandler,
  getWebhooksWebhookIdFailedEventsHandler,
} from '../routes'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    getWebhooksHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks',
    postWebhooksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks/:webhook_id',
    getWebhooksWebhookIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhooks/:webhook_id',
    deleteWebhooksWebhookIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/webhooks/:webhook_id',
    patchWebhooksWebhookIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks/:webhook_id/rotate-signing-secret',
    postWebhooksWebhookIdRotateSigningSecretHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks/:webhook_id/failed-events',
    getWebhooksWebhookIdFailedEventsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
