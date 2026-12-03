import { Hono } from 'hono'
import {
  getWebhooksHandler,
  postWebhooksHandler,
  postWebhooksRegenerateTokenIdHandler,
  postWebhooksResendActivityIdHandler,
  getWebhooksIdHandler,
  deleteWebhooksIdHandler,
  patchWebhooksIdHandler,
} from '../routes'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    getWebhooksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks',
    postWebhooksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks/regenerate-token/:id',
    postWebhooksRegenerateTokenIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks/resend/:activityId',
    postWebhooksResendActivityIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks/:id',
    getWebhooksIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhooks/:id',
    deleteWebhooksIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/webhooks/:id',
    patchWebhooksIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
