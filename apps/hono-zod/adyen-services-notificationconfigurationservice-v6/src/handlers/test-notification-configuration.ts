import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { TestNotificationConfigurationRequestSchema } from '../components'

export const testNotificationConfigurationHandler = new Hono().post(
  '/testNotificationConfiguration',
  sValidator('json', TestNotificationConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
