import { Hono } from 'hono'
import {
  getNotificationsHandler,
  getNotificationsNotificationIdHandler,
  getNotificationsNotificationIdLogsHandler,
  postNotificationsNotificationIdReplayHandler,
} from '../routes'

export const notificationsHandler = new Hono()
  .get(
    '/notifications',
    getNotificationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/:notification_id',
    getNotificationsNotificationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/:notification_id/logs',
    getNotificationsNotificationIdLogsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/notifications/:notification_id/replay',
    postNotificationsNotificationIdReplayHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
