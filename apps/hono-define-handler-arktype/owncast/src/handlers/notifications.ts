import { Hono } from 'hono'
import { postNotificationsRegisterHandler } from '../routes'

export const notificationsHandler = new Hono().post(
  '/notifications/register',
  postNotificationsRegisterHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
