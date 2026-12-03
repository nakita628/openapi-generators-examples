import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const accountIdHandler = new Hono().get(
  '/:account_id/builds/status',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
