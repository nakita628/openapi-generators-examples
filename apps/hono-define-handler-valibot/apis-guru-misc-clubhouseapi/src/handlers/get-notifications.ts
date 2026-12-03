import { Hono } from 'hono'
import { getGetNotificationsHandler } from '../routes'

export const getNotificationsHandler = new Hono().get(
  '/get_notifications',
  getGetNotificationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
