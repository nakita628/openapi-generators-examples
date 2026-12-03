import { Hono } from 'hono'
import {
  deleteWebhooksWebhookIdTokenMessageIdHandler,
  patchWebhooksWebhookIdTokenMessageIdHandler,
  getWebhooksWebhookIdTokenHandler,
  postWebhooksWebhookIdTokenHandler,
  deleteWebhooksWebhookIdTokenHandler,
  patchWebhooksWebhookIdTokenHandler,
  getWebhooksWebhookIdHandler,
  deleteWebhooksWebhookIdHandler,
  patchWebhooksWebhookIdHandler,
  postWebhooksWebhookIdTokenGithubHandler,
} from '../routes'

export const webhooksHandler = new Hono()
  .delete(
    '/webhooks/:webhook_id/:token/:message_id',
    deleteWebhooksWebhookIdTokenMessageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/webhooks/:webhook_id/:token/:message_id',
    patchWebhooksWebhookIdTokenMessageIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks/:webhook_id/:token',
    getWebhooksWebhookIdTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks/:webhook_id/:token',
    postWebhooksWebhookIdTokenHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhooks/:webhook_id/:token',
    deleteWebhooksWebhookIdTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/webhooks/:webhook_id/:token',
    patchWebhooksWebhookIdTokenHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks/:webhook_id',
    getWebhooksWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhooks/:webhook_id',
    deleteWebhooksWebhookIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/webhooks/:webhook_id',
    patchWebhooksWebhookIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks/:webhook_id/:token/github',
    postWebhooksWebhookIdTokenGithubHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
