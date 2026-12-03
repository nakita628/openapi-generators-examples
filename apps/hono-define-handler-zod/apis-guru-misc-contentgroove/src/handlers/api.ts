import { Hono } from 'hono'
import {
  getApiV1ClipsHandler,
  postApiV1ClipsHandler,
  getApiV1ClipsIdHandler,
  putApiV1ClipsIdHandler,
  deleteApiV1ClipsIdHandler,
  getApiV1DirectUploadsHandler,
  getApiV1MediasHandler,
  postApiV1MediasHandler,
  getApiV1MediasIdHandler,
  putApiV1MediasIdHandler,
  deleteApiV1MediasIdHandler,
  getApiV1WebhookSubscriptionsHandler,
  postApiV1WebhookSubscriptionsHandler,
  getApiV1WebhookSubscriptionsIdHandler,
  deleteApiV1WebhookSubscriptionsIdHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/clips',
    getApiV1ClipsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/clips',
    postApiV1ClipsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/clips/:id',
    getApiV1ClipsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/clips/:id',
    putApiV1ClipsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/clips/:id',
    deleteApiV1ClipsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/direct_uploads',
    getApiV1DirectUploadsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/medias',
    getApiV1MediasHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/medias',
    postApiV1MediasHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/medias/:id',
    getApiV1MediasIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/medias/:id',
    putApiV1MediasIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/medias/:id',
    deleteApiV1MediasIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/webhook_subscriptions',
    getApiV1WebhookSubscriptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/webhook_subscriptions',
    postApiV1WebhookSubscriptionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/webhook_subscriptions/:id',
    getApiV1WebhookSubscriptionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/webhook_subscriptions/:id',
    deleteApiV1WebhookSubscriptionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
