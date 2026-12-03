import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { UpdateNotificationConfigurationRequestSchema } from '../components'

export const updateNotificationConfigurationHandler = new Hono().post(
  '/updateNotificationConfiguration',
  tbValidator('json', UpdateNotificationConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
