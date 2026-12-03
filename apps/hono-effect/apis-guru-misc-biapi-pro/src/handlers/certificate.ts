import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const certificateHandler = new Hono().get(
  '/certificate/:type',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String }))),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
