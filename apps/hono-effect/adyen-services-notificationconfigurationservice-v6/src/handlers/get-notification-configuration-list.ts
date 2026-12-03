import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { EmptyRequestSchema } from '../components'

export const getNotificationConfigurationListHandler = new Hono().post(
  '/getNotificationConfigurationList',
  sValidator('json', Schema.toStandardSchemaV1(EmptyRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
