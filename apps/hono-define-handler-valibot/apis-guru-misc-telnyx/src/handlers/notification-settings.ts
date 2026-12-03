import { Hono } from 'hono'
import {
  getNotificationSettingsHandler,
  postNotificationSettingsHandler,
  getNotificationSettingsIdHandler,
  deleteNotificationSettingsIdHandler,
} from '../routes'

export const notificationSettingsHandler = new Hono()
  .get(
    '/notification_settings',
    getNotificationSettingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/notification_settings',
    postNotificationSettingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notification_settings/:id',
    getNotificationSettingsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/notification_settings/:id',
    deleteNotificationSettingsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
