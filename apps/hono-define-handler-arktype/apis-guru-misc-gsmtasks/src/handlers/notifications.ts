import { Hono } from 'hono'
import {
  getNotificationsIndexHandler,
  postNotificationsIndexHandler,
  getNotificationsIdIndexHandler,
} from '../routes'

export const notificationsHandler = new Hono()
  .get(
    '/notifications/',
    getNotificationsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/notifications/',
    postNotificationsIndexHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notifications/:id/',
    getNotificationsIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
