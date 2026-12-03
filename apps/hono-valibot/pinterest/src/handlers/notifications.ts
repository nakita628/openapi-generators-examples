import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { NotificationPostRequestSchema } from '../components'

export const notificationsHandler = new Hono().post(
  '/notifications',
  sValidator('json', NotificationPostRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
