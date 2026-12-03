import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const promotionReportHandler = new Hono().get(
  '/promotion_report',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        limit: Schema.optionalKey(Schema.String),
        marketplace_id: Schema.String,
        offset: Schema.optionalKey(Schema.String),
        promotion_status: Schema.optionalKey(Schema.String),
        promotion_type: Schema.optionalKey(Schema.String),
        q: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
