import { Hono } from 'hono'
import { postGetNotificationConfigurationHandler } from '../routes'

export const getNotificationConfigurationHandler = new Hono().post(
  '/getNotificationConfiguration',
  postGetNotificationConfigurationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
