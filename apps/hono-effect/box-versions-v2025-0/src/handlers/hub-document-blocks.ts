import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const hubDocumentBlocksHandler = new Hono().get(
  '/hub_document_blocks',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        hub_id: Schema.String,
        page_id: Schema.String,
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
