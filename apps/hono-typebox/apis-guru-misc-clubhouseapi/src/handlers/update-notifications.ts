import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const updateNotificationsHandler = new Hono().post(
  '/update_notifications',
  tbValidator('json', Type.Object({})),
  (c) => { throw new Error('Not implemented') },
)
