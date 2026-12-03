import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GetNotificationConfigurationRequestSchema } from '../components'

export const getNotificationConfigurationHandler = new Hono().post(
  '/getNotificationConfiguration',
  sValidator('json', Schema.toStandardSchemaV1(GetNotificationConfigurationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
