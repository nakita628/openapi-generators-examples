import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const logsSocketHandler = new Hono().get(
  '/logs-socket/:appId',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
