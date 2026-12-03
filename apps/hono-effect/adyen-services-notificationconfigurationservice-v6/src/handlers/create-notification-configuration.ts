import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateNotificationConfigurationRequestSchema } from '../components'

export const createNotificationConfigurationHandler = new Hono().post(
  '/createNotificationConfiguration',
  sValidator('json', Schema.toStandardSchemaV1(CreateNotificationConfigurationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
