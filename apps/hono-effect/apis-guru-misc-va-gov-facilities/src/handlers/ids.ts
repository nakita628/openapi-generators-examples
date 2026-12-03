import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const idsHandler = new Hono().get(
  '/ids',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        type: Schema.optionalKey(Schema.Literals(['health', 'cemetery', 'benefits', 'vet_center'])),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
