import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AppPkgNotificationSchema } from '../components'

export const userDefinedNotificationHandler = new Hono().post(
  '/user_defined_notification',
  sValidator('json', Schema.toStandardSchemaV1(AppPkgNotificationSchema)),
  (c) => { throw new Error('Not implemented') },
)
