import { Hono } from 'hono'
import {
  getNotificationSettingsOwnersOwnerIdHandler,
  patchNotificationSettingsOwnersOwnerIdHandler,
  getNotificationSettingsOverridesHandler,
  getNotificationSettingsOverridesServicesServiceIdHandler,
  patchNotificationSettingsOverridesServicesServiceIdHandler,
} from '../routes'

export const notificationSettingsHandler = new Hono()
  .get(
    '/notification-settings/owners/:ownerId',
    getNotificationSettingsOwnersOwnerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/notification-settings/owners/:ownerId',
    patchNotificationSettingsOwnersOwnerIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notification-settings/overrides',
    getNotificationSettingsOverridesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notification-settings/overrides/services/:serviceId',
    getNotificationSettingsOverridesServicesServiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/notification-settings/overrides/services/:serviceId',
    patchNotificationSettingsOverridesServicesServiceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
