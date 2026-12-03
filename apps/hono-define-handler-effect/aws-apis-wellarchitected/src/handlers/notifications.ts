import { Hono } from 'hono'
import { postNotificationsHandler } from '../routes'

export const notificationsHandler = new Hono().post(
  '/notifications',
  postNotificationsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
