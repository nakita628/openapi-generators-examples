import { Hono } from 'hono'
import {
  getWebhooksHandler,
  postWebhooksHandler,
  getWebhooksWebhookIdHandler,
  deleteWebhooksWebhookIdHandler,
  patchWebhooksWebhookIdHandler,
  postWebhooksWebhookIdSigningSecretRotateHandler,
  getWebhooksWebhookIdEventsHandler,
  getWebhooksWebhookIdEventsEventIdHandler,
  postWebhooksWebhookIdEventsEventIdReplayHandler,
  getWebhooksWebhookIdEventsEventIdAttemptsHandler,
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
  .get(
    '/webhooks/:webhook_id',
    getWebhooksWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhooks/:webhook_id',
    deleteWebhooksWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/webhooks/:webhook_id',
    patchWebhooksWebhookIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks/:webhook_id/signing-secret/rotate',
    postWebhooksWebhookIdSigningSecretRotateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks/:webhook_id/events',
    getWebhooksWebhookIdEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks/:webhook_id/events/:event_id',
    getWebhooksWebhookIdEventsEventIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks/:webhook_id/events/:event_id/replay',
    postWebhooksWebhookIdEventsEventIdReplayHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks/:webhook_id/events/:event_id/attempts',
    getWebhooksWebhookIdEventsEventIdAttemptsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
