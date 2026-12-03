import { Hono } from 'hono'
import {
  getNotificationSettingsHandler,
  postNotificationSettingsHandler,
  getNotificationSettingsNotificationSettingIdHandler,
  deleteNotificationSettingsNotificationSettingIdHandler,
  patchNotificationSettingsNotificationSettingIdHandler,
} from '../routes'

export const notificationSettingsHandler = new Hono()
  .get(
    '/notification-settings',
    getNotificationSettingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/notification-settings',
    postNotificationSettingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notification-settings/:notification_setting_id',
    getNotificationSettingsNotificationSettingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/notification-settings/:notification_setting_id',
    deleteNotificationSettingsNotificationSettingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/notification-settings/:notification_setting_id',
    patchNotificationSettingsNotificationSettingIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
