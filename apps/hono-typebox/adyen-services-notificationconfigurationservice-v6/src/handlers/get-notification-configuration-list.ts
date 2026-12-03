import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { EmptyRequestSchema } from '../components'

export const getNotificationConfigurationListHandler = new Hono().post(
  '/getNotificationConfigurationList',
  tbValidator('json', EmptyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
