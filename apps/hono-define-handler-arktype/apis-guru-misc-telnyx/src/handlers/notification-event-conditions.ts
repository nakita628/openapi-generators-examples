import { Hono } from 'hono'
import { getNotificationEventConditionsHandler } from '../routes'

export const notificationEventConditionsHandler = new Hono().get(
  '/notification_event_conditions',
  getNotificationEventConditionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
