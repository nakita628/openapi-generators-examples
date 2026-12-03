import { Hono } from 'hono'
import { postNotificationsHandler } from '../routes'

export const notificationsHandler = new Hono().post(
  '/notifications',
  postNotificationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
