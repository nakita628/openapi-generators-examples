import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const textOperationsHandler = new Hono().get(
  '/textOperations/:operationId',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ operationId: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
