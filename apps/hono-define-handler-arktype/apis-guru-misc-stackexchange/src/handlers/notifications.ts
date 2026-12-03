import { Hono } from 'hono'
import { getNotificationsHandler, getNotificationsUnreadHandler } from '../routes'

export const notificationsHandler = new Hono()
  .get(
    '/notifications',
    getNotificationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/unread',
    getNotificationsUnreadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
