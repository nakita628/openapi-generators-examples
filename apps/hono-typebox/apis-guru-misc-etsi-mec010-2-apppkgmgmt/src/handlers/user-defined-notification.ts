import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AppPkgNotificationSchema } from '../components'

export const userDefinedNotificationHandler = new Hono().post(
  '/user_defined_notification',
  tbValidator('json', AppPkgNotificationSchema),
  (c) => { throw new Error('Not implemented') },
)
