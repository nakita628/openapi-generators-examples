import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const pairHandler = new Hono().get(
  '/pair/sim/jaccard/:id1/:id2',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ id2: Schema.String, id1: Schema.String })),
  ),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ object_category: Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
