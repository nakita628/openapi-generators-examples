import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const convertcurrencyHandler = new Hono().get(
  '/convertcurrency',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        license: Schema.String,
        from: Schema.String,
        to: Schema.String,
        amount: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
