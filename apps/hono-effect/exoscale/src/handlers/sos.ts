import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const sosHandler = new Hono().get(
  '/sos/:bucket/presigned-url',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String }))),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
