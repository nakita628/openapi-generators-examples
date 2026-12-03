import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const getcountrystandardHandler = new Hono().get(
  '/getcountrystandard',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ license: Schema.String, country: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
