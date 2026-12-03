import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const getcompanymatchHandler = new Hono().get(
  '/getcompanymatch',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ license: Schema.String, company: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
