import { Hono } from 'hono'
import {
  getNotificationsHandler,
  postNotificationsHandler,
  postNotificationsTestHandler,
  getNotificationsTypesHandler,
  putNotificationsIdHandler,
  deleteNotificationsIdHandler,
} from '../routes'

export const notificationsHandler = new Hono()
  .get(
    '/notifications',
    getNotificationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/notifications',
    postNotificationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/notifications/test',
    postNotificationsTestHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/types',
    getNotificationsTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/notifications/:id',
    putNotificationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/notifications/:id',
    deleteNotificationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
