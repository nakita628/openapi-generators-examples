import { Hono } from 'hono'
import {
  postNotificationsAdminHandler,
  getNotificationsServicesHandler,
  getNotificationsTypesHandler,
  getNotificationsUserIdHandler,
  postNotificationsUserIdReadHandler,
  getNotificationsUserIdSummaryHandler,
  postNotificationsUserIdUnreadHandler,
} from '../routes'

export const notificationsHandler = new Hono()
  .post(
    '/Notifications/Admin',
    postNotificationsAdminHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Notifications/Services',
    getNotificationsServicesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Notifications/Types',
    getNotificationsTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Notifications/:userId',
    getNotificationsUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Notifications/:userId/Read',
    postNotificationsUserIdReadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Notifications/:userId/Summary',
    getNotificationsUserIdSummaryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Notifications/:userId/Unread',
    postNotificationsUserIdUnreadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
