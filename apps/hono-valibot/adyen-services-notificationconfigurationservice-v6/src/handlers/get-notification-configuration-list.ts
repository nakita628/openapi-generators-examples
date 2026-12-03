import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { EmptyRequestSchema } from '../components'

export const getNotificationConfigurationListHandler = new Hono().post(
  '/getNotificationConfigurationList',
  sValidator('json', EmptyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
