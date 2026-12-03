import { Hono } from 'hono'
import { postNotificationsListHandler } from '../routes'

export const notificationsListHandler = new Hono().post(
  '/notifications.list',
  postNotificationsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
