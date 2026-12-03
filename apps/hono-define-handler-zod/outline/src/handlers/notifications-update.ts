import { Hono } from 'hono'
import { postNotificationsUpdateHandler } from '../routes'

export const notificationsUpdateHandler = new Hono().post(
  '/notifications.update',
  postNotificationsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
