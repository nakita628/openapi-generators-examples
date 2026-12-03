import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const contentJsonHandler = new Hono().get(
  '/content.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ sql: Schema.String, _shape: Schema.Literal('array') }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
