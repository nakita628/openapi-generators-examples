import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DeleteNotificationConfigurationRequestSchema } from '../components'

export const deleteNotificationConfigurationsHandler = new Hono().post(
  '/deleteNotificationConfigurations',
  tbValidator('json', DeleteNotificationConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
