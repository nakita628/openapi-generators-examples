import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const publicKeyHandler = new Hono().get(
  '/publicKey',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        purpose: Schema.optionalKey(Schema.String),
        format: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
