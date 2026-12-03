import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const getfullnamematchHandler = new Hono().get(
  '/getfullnamematch',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ license: Schema.String, fullname: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
