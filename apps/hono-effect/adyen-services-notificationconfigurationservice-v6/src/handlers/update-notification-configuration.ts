import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UpdateNotificationConfigurationRequestSchema } from '../components'

export const updateNotificationConfigurationHandler = new Hono().post(
  '/updateNotificationConfiguration',
  sValidator('json', Schema.toStandardSchemaV1(UpdateNotificationConfigurationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
