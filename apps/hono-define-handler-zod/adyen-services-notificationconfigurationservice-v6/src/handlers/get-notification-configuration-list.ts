import { Hono } from 'hono'
import { postGetNotificationConfigurationListHandler } from '../routes'

export const getNotificationConfigurationListHandler = new Hono().post(
  '/getNotificationConfigurationList',
  postGetNotificationConfigurationListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
