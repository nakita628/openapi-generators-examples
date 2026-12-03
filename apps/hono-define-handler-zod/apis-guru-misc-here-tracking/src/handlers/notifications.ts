import { Hono } from 'hono'
import {
  getNotificationsV3HealthHandler,
  getNotificationsV3RegistrationChannelIdHandler,
  putNotificationsV3RegistrationChannelIdHandler,
  deleteNotificationsV3RegistrationChannelIdHandler,
  getNotificationsV3RegistrationsHandler,
  postNotificationsV3RegistrationsHandler,
  deleteNotificationsV3RegistrationsHandler,
  getNotificationsV3VersionHandler,
} from '../routes'

export const notificationsHandler = new Hono()
  .get(
    '/notifications/v3/health',
    getNotificationsV3HealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/v3/registration/:channelId',
    getNotificationsV3RegistrationChannelIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/notifications/v3/registration/:channelId',
    putNotificationsV3RegistrationChannelIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/notifications/v3/registration/:channelId',
    deleteNotificationsV3RegistrationChannelIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/v3/registrations',
    getNotificationsV3RegistrationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/notifications/v3/registrations',
    postNotificationsV3RegistrationsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/notifications/v3/registrations',
    deleteNotificationsV3RegistrationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/v3/version',
    getNotificationsV3VersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
