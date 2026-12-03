import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TestNotificationConfigurationRequestSchema } from '../components'

export const testNotificationConfigurationHandler = new Hono().post(
  '/testNotificationConfiguration',
  sValidator('json', Schema.toStandardSchemaV1(TestNotificationConfigurationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
