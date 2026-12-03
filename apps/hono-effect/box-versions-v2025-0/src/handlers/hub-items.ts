import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const hubItemsHandler = new Hono().get(
  '/hub_items',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        hub_id: Schema.String,
        parent_id: Schema.optionalKey(Schema.String),
        marker: Schema.optionalKey(Schema.String),
        limit: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isLessThanOrEqualToBigInt(1000n),
          ),
        ),
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  ),
  (c) => { throw new Error('Not implemented') },
)
