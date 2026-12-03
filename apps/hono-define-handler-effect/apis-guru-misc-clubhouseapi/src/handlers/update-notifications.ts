import { Hono } from 'hono'
import { postUpdateNotificationsHandler } from '../routes'

export const updateNotificationsHandler = new Hono().post(
  '/update_notifications',
  postUpdateNotificationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
