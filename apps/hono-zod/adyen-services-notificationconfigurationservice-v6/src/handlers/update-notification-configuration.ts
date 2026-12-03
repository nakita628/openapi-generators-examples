import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { UpdateNotificationConfigurationRequestSchema } from '../components'

export const updateNotificationConfigurationHandler = new Hono().post(
  '/updateNotificationConfiguration',
  sValidator('json', UpdateNotificationConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
