import { Hono } from 'hono'
import {
  getPushNotificationsIndexHandler,
  postPushNotificationsIndexHandler,
  getPushNotificationsIdIndexHandler,
  putPushNotificationsIdIndexHandler,
  deletePushNotificationsIdIndexHandler,
  patchPushNotificationsIdIndexHandler,
  postPushNotificationsIdResendIndexHandler,
} from '../routes'

export const pushNotificationsHandler = new Hono()
  .get(
    '/push_notifications/',
    getPushNotificationsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/push_notifications/',
    postPushNotificationsIndexHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/push_notifications/:id/',
    getPushNotificationsIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/push_notifications/:id/',
    putPushNotificationsIdIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/push_notifications/:id/',
    deletePushNotificationsIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/push_notifications/:id/',
    patchPushNotificationsIdIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/push_notifications/:id/resend/',
    postPushNotificationsIdResendIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
