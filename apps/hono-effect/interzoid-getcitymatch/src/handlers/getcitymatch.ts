import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const getcitymatchHandler = new Hono().get(
  '/getcitymatch',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ license: Schema.String, city: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
