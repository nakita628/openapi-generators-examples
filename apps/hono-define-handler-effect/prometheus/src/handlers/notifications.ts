import { Hono } from 'hono'
import { getNotificationsHandler } from '../routes'

export const notificationsHandler = new Hono().get(
  '/notifications',
  getNotificationsHandler(async (c) => { throw new Error('Not implemented') }),
)
