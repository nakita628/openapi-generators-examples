import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { DeleteNotificationConfigurationRequestSchema } from '../components'

export const deleteNotificationConfigurationsHandler = new Hono().post(
  '/deleteNotificationConfigurations',
  sValidator('json', DeleteNotificationConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
