import { Hono } from 'hono'
import { getNotificationsHandler } from '../routes'

export const notificationsHandler = new Hono().get(
  '/notifications',
  getNotificationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
