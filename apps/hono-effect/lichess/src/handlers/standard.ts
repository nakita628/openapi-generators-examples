import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const standardHandler = new Hono().get(
  '/standard',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        fen: Schema.String,
        dtc: Schema.optionalKey(Schema.Literals(['never', 'auxiliary', 'always'])),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
