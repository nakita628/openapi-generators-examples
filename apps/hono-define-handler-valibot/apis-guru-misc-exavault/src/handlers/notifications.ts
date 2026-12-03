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
    getNotificationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/notifications',
    postNotificationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/:id',
    getNotificationsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/notifications/:id',
    deleteNotificationsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/notifications/:id',
    patchNotificationsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
