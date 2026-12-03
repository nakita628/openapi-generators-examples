import { Hono } from 'hono'
import {
  getNotificationsEmailhooksOwnerIdHandler,
  postNotificationsEmailhooksOwnerIdHandler,
  putNotificationsEmailhooksOwnerIdIdHandler,
  deleteNotificationsEmailhooksOwnerIdIdHandler,
  getNotificationsInfoEventsHandler,
  getNotificationsInfoWebhookformatsHandler,
  getNotificationsWebhooksOwnerIdHandler,
  postNotificationsWebhooksOwnerIdHandler,
  putNotificationsWebhooksOwnerIdIdHandler,
  deleteNotificationsWebhooksOwnerIdIdHandler,
} from '../routes'

export const notificationsHandler = new Hono()
  .get(
    '/notifications/emailhooks/:ownerId',
    getNotificationsEmailhooksOwnerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/notifications/emailhooks/:ownerId',
    postNotificationsEmailhooksOwnerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/notifications/emailhooks/:ownerId/:id',
    putNotificationsEmailhooksOwnerIdIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/notifications/emailhooks/:ownerId/:id',
    deleteNotificationsEmailhooksOwnerIdIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/info/events',
    getNotificationsInfoEventsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/info/webhookformats',
    getNotificationsInfoWebhookformatsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/webhooks/:ownerId',
    getNotificationsWebhooksOwnerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/notifications/webhooks/:ownerId',
    postNotificationsWebhooksOwnerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/notifications/webhooks/:ownerId/:id',
    putNotificationsWebhooksOwnerIdIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/notifications/webhooks/:ownerId/:id',
    deleteNotificationsWebhooksOwnerIdIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
