import { Hono } from 'hono'
import { postFdxNotificationsHandler } from '../routes'

export const fdxHandler = new Hono().post(
  '/fdx/notifications',
  postFdxNotificationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
