import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const rootHandler = new Hono().post(
  '/',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String),
        propWithReadOnly: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
        propWithWriteOnly: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
