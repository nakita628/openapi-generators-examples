import { Hono } from 'hono'
import {
  getNotificationsHandler,
  postNotificationsHandler,
  getNotificationsIdHandler,
  deleteNotificationsIdHandler,
  patchNotificationsIdHandler,
} from '../routes'

export const notificationsHandler = new Hono()
  .get(
    '/notifications',
    getNotificationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/notifications',
    postNotificationsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/:id',
    getNotificationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/notifications/:id',
    deleteNotificationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/notifications/:id',
    patchNotificationsIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
