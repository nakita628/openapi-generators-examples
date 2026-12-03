import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const getcurrencyrateHandler = new Hono().get(
  '/getcurrencyrate',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ license: Schema.String, symbol: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
