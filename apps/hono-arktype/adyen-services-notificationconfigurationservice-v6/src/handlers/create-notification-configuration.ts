import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CreateNotificationConfigurationRequestSchema } from '../components'

export const createNotificationConfigurationHandler = new Hono().post(
  '/createNotificationConfiguration',
  sValidator('json', CreateNotificationConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
