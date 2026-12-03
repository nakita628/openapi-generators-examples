import { Hono } from 'hono'
import { postUserDefinedNotificationHandler } from '../routes'

export const userDefinedNotificationHandler = new Hono().post(
  '/user_defined_notification',
  postUserDefinedNotificationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
