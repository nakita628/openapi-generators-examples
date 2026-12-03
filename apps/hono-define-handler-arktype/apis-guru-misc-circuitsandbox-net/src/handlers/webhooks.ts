import { Hono } from 'hono'
import {
  getWebhooksHandler,
  postWebhooksHandler,
  deleteWebhooksHandler,
  postWebhooksIncomingCreateConversationIdHandler,
  getWebhooksIncomingUserUserIdHandler,
  postWebhooksIncomingWebhookIdHandler,
  deleteWebhooksIncomingWebhookIdHandler,
  postWebhooksPresenceHandler,
  putWebhooksPresenceIdHandler,
  getWebhooksIdHandler,
  putWebhooksIdHandler,
  deleteWebhooksIdHandler,
} from '../routes'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    getWebhooksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks',
    postWebhooksHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhooks',
    deleteWebhooksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks/incoming/create/:conversationId',
    postWebhooksIncomingCreateConversationIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks/incoming/user/:userId',
    getWebhooksIncomingUserUserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks/incoming/:webhookId',
    postWebhooksIncomingWebhookIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhooks/incoming/:webhookId',
    deleteWebhooksIncomingWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks/presence',
    postWebhooksPresenceHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/webhooks/presence/:id',
    putWebhooksPresenceIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks/:id',
    getWebhooksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/webhooks/:id',
    putWebhooksIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhooks/:id',
    deleteWebhooksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
