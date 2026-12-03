import { Hono } from 'hono'
import { putNotificationsWebhooksHandler } from '../routes'

export const notificationsHandler = new Hono().put(
  '/notifications/webhooks',
  putNotificationsWebhooksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
