import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const updateNotificationsHandler = new Hono().post(
  '/update_notifications',
  sValidator('json', v.object({})),
  (c) => { throw new Error('Not implemented') },
)
