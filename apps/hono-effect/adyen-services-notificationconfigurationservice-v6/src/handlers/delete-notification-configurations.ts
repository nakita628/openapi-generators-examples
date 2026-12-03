import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DeleteNotificationConfigurationRequestSchema } from '../components'

export const deleteNotificationConfigurationsHandler = new Hono().post(
  '/deleteNotificationConfigurations',
  sValidator('json', Schema.toStandardSchemaV1(DeleteNotificationConfigurationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
