import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const getcitystandardHandler = new Hono().get(
  '/getcitystandard',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ license: Schema.String, city: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
