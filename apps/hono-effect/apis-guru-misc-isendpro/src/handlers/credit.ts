import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const creditHandler = new Hono().get(
  '/credit',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ keyid: Schema.String, credit: Schema.Literals(['1', '2']) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
