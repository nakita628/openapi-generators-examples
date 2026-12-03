import { Hono } from 'hono'
import {
  postWebhooksSvixHandler,
  deleteWebhooksSvixHandler,
  postWebhooksSvixUrlHandler,
} from '../routes'

export const webhooksHandler = new Hono()
  .post(
    '/webhooks/svix',
    postWebhooksSvixHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhooks/svix',
    deleteWebhooksSvixHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks/svix_url',
    postWebhooksSvixUrlHandler(async (c) => { throw new Error('Not implemented') }),
  )
