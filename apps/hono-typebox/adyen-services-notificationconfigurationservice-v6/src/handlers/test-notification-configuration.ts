import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { TestNotificationConfigurationRequestSchema } from '../components'

export const testNotificationConfigurationHandler = new Hono().post(
  '/testNotificationConfiguration',
  tbValidator('json', TestNotificationConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
