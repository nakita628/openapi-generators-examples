import { Hono } from 'hono'
import {
  getNotificationsHandler,
  postNotificationsHandler,
  postNotificationsUpdateHandler,
  getNotificationsIdHandler,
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
    '/notifications/update',
    postNotificationsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/:id',
    getNotificationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
