import { Hono } from 'hono'
import { getNotificationEventsHandler } from '../routes'

export const notificationEventsHandler = new Hono().get(
  '/notification_events',
  getNotificationEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
