import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const rootHandler = new Hono().get(
  '/',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        test: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
