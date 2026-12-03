import { Hono } from 'hono'
import {
  getNotificationProfilesHandler,
  postNotificationProfilesHandler,
  getNotificationProfilesIdHandler,
  deleteNotificationProfilesIdHandler,
  patchNotificationProfilesIdHandler,
} from '../routes'

export const notificationProfilesHandler = new Hono()
  .get(
    '/notification_profiles',
    getNotificationProfilesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/notification_profiles',
    postNotificationProfilesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notification_profiles/:id',
    getNotificationProfilesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/notification_profiles/:id',
    deleteNotificationProfilesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/notification_profiles/:id',
    patchNotificationProfilesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
