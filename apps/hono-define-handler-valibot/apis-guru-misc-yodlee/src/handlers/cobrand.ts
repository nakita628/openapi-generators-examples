import { Hono } from 'hono'
import {
  getCobrandConfigNotificationsEventsHandler,
  putCobrandConfigNotificationsEventsEventNameHandler,
  postCobrandConfigNotificationsEventsEventNameHandler,
  deleteCobrandConfigNotificationsEventsEventNameHandler,
  postCobrandLoginHandler,
  postCobrandLogoutHandler,
  getCobrandPublicKeyHandler,
} from '../routes'

export const cobrandHandler = new Hono()
  .get(
    '/cobrand/config/notifications/events',
    getCobrandConfigNotificationsEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/cobrand/config/notifications/events/:eventName',
    putCobrandConfigNotificationsEventsEventNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cobrand/config/notifications/events/:eventName',
    postCobrandConfigNotificationsEventsEventNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cobrand/config/notifications/events/:eventName',
    deleteCobrandConfigNotificationsEventsEventNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cobrand/login',
    postCobrandLoginHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cobrand/logout',
    postCobrandLogoutHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cobrand/publicKey',
    getCobrandPublicKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
