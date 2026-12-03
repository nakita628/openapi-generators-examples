import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const updateNotificationsHandler = new Hono().post(
  '/update_notifications',
  sValidator('json', type({})),
  (c) => { throw new Error('Not implemented') },
)
