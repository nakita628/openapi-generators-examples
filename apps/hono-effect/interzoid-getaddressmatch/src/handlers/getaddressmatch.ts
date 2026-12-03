import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const getaddressmatchHandler = new Hono().get(
  '/getaddressmatch',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ license: Schema.String, address: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
