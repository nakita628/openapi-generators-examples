import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const languagesHandler = new Hono().get(
  '/languages',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ filter: Schema.optionalKey(Schema.Literal('texttracks')) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
