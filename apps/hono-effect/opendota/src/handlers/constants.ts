import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const constantsHandler = new Hono().get(
  '/constants/:resource',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
