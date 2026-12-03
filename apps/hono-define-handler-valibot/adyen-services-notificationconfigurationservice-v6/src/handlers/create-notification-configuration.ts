import { Hono } from 'hono'
import { postCreateNotificationConfigurationHandler } from '../routes'

export const createNotificationConfigurationHandler = new Hono().post(
  '/createNotificationConfiguration',
  postCreateNotificationConfigurationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
