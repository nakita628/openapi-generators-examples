import { Hono } from 'hono'
import { postNotificationsUpdateAllHandler } from '../routes'

export const notificationsUpdateAllHandler = new Hono().post(
  '/notifications.update_all',
  postNotificationsUpdateAllHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
