import { Hono } from 'hono'
import {
  getNotificationChannelsHandler,
  postNotificationChannelsHandler,
  getNotificationChannelsIdHandler,
  deleteNotificationChannelsIdHandler,
  patchNotificationChannelsIdHandler,
} from '../routes'

export const notificationChannelsHandler = new Hono()
  .get(
    '/notification_channels',
    getNotificationChannelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/notification_channels',
    postNotificationChannelsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notification_channels/:id',
    getNotificationChannelsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/notification_channels/:id',
    deleteNotificationChannelsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/notification_channels/:id',
    patchNotificationChannelsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
