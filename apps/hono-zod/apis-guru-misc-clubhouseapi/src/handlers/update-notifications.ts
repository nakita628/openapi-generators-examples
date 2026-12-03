import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const updateNotificationsHandler = new Hono().post(
  '/update_notifications',
  sValidator('json', z.object({})),
  (c) => { throw new Error('Not implemented') },
)
