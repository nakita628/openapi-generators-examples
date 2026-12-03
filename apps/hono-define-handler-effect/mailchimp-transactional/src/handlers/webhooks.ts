import { Hono } from 'hono'
import {
  postWebhooksListHandler,
  postWebhooksAddHandler,
  postWebhooksInfoHandler,
  postWebhooksUpdateHandler,
  postWebhooksDeleteHandler,
} from '../routes'

export const webhooksHandler = new Hono()
  .post(
    '/webhooks/list',
    postWebhooksListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks/add',
    postWebhooksAddHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks/info',
    postWebhooksInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks/update',
    postWebhooksUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks/delete',
    postWebhooksDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
