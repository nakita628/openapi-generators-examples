import { Hono } from 'hono'
import { putNotificationsMarkReadJsonHandler } from '../routes'

export const notificationsHandler = new Hono().put(
  '/notifications/mark-read.json',
  putNotificationsMarkReadJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
