import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { GetNotificationConfigurationRequestSchema } from '../components'

export const getNotificationConfigurationHandler = new Hono().post(
  '/getNotificationConfiguration',
  sValidator('json', GetNotificationConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
