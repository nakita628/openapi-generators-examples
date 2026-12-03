import { Hono } from 'hono'
import {
  getNotificationsHandler,
  putNotificationsHandler,
  deleteNotificationsHandler,
  getNotificationsIdHandler,
  putNotificationsIdHandler,
  deleteNotificationsIdHandler,
} from '../routes'

export const notificationsHandler = new Hono()
  .get(
    '/notifications',
    getNotificationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/notifications',
    putNotificationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/notifications',
    deleteNotificationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/:id',
    getNotificationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/notifications/:id',
    putNotificationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/notifications/:id',
    deleteNotificationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
