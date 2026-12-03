import { Hono } from 'hono'
import { postUpdateNotificationConfigurationHandler } from '../routes'

export const updateNotificationConfigurationHandler = new Hono().post(
  '/updateNotificationConfiguration',
  postUpdateNotificationConfigurationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
