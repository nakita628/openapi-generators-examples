import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { NotificationPostRequestSchema } from '../components'

export const notificationsHandler = new Hono().post(
  '/notifications',
  tbValidator('json', NotificationPostRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
