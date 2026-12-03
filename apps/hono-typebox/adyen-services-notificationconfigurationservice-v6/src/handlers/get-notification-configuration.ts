import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { GetNotificationConfigurationRequestSchema } from '../components'

export const getNotificationConfigurationHandler = new Hono().post(
  '/getNotificationConfiguration',
  tbValidator('json', GetNotificationConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
