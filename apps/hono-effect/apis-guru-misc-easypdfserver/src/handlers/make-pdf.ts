import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const makePdfHandler = new Hono().post(
  '/make-pdf',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        html: Schema.optionalKey(Schema.String),
        key: Schema.String,
        url: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
