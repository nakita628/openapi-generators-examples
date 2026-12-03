import { Hono } from 'hono'
import {
  getConfigsNotificationsEventsHandler,
  putConfigsNotificationsEventsEventNameHandler,
  postConfigsNotificationsEventsEventNameHandler,
  deleteConfigsNotificationsEventsEventNameHandler,
  getConfigsPublicKeyHandler,
} from '../routes'

export const configsHandler = new Hono()
  .get(
    '/configs/notifications/events',
    getConfigsNotificationsEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/configs/notifications/events/:eventName',
    putConfigsNotificationsEventsEventNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/configs/notifications/events/:eventName',
    postConfigsNotificationsEventsEventNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/configs/notifications/events/:eventName',
    deleteConfigsNotificationsEventsEventNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/configs/publicKey',
    getConfigsPublicKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
