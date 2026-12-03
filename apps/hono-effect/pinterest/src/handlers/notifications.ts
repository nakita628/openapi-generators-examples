import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { NotificationPostRequestSchema } from '../components'

export const notificationsHandler = new Hono().post(
  '/notifications',
  sValidator('json', Schema.toStandardSchemaV1(NotificationPostRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
