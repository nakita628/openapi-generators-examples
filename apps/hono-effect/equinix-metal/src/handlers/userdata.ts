import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const userdataHandler = new Hono().post(
  '/userdata/validate',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ userdata: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
