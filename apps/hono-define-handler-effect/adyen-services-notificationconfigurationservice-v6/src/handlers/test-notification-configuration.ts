import { Hono } from 'hono'
import { postTestNotificationConfigurationHandler } from '../routes'

export const testNotificationConfigurationHandler = new Hono().post(
  '/testNotificationConfiguration',
  postTestNotificationConfigurationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
