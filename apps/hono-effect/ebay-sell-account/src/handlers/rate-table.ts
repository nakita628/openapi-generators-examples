import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const rateTableHandler = new Hono().get(
  '/rate_table',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ country_code: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
