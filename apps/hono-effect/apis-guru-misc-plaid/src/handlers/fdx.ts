import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { FDXNotificationSchema } from '../components'

export const fdxHandler = new Hono().post(
  '/fdx/notifications',
  sValidator('json', Schema.toStandardSchemaV1(FDXNotificationSchema)),
  (c) => { throw new Error('Not implemented') },
)
