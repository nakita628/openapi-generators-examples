import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CreateNotificationConfigurationRequestSchema } from '../components'

export const createNotificationConfigurationHandler = new Hono().post(
  '/createNotificationConfiguration',
  tbValidator('json', CreateNotificationConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
