import { Hono } from 'hono'
import {
  getNotificationsHandler,
  putNotificationsHandler,
  getNotificationsNewHandler,
  getNotificationsThreadsIdHandler,
  patchNotificationsThreadsIdHandler,
} from '../routes'

export const notificationsHandler = new Hono()
  .get(
    '/notifications',
    getNotificationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/notifications',
    putNotificationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/new',
    getNotificationsNewHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/threads/:id',
    getNotificationsThreadsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/notifications/threads/:id',
    patchNotificationsThreadsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
