import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const oneOfWithTypeHandler = new Hono().post(
  '/one-of-with-type',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        event: Schema.optionalKey(
          Schema.Union([
            Schema.Unknown.annotate({ description: 'oneof one' }),
            Schema.Unknown.annotate({ description: 'oneof two' }),
          ]),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
