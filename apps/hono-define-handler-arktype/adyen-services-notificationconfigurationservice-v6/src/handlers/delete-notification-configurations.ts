import { Hono } from 'hono'
import { postDeleteNotificationConfigurationsHandler } from '../routes'

export const deleteNotificationConfigurationsHandler = new Hono().post(
  '/deleteNotificationConfigurations',
  postDeleteNotificationConfigurationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
