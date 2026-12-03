import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const listingViolationHandler = new Hono().get(
  '/listing_violation',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        compliance_type: Schema.optionalKey(Schema.String),
        offset: Schema.optionalKey(Schema.String),
        listing_id: Schema.optionalKey(Schema.String),
        limit: Schema.optionalKey(Schema.String),
        filter: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'x-ebay-c-marketplace-id': Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
