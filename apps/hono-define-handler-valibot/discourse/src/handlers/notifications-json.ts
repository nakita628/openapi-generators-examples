import { Hono } from 'hono'
import { getNotificationsJsonHandler } from '../routes'

export const notificationsJsonHandler = new Hono().get(
  '/notifications.json',
  getNotificationsJsonHandler(async (c) => { throw new Error('Not implemented') }),
)
