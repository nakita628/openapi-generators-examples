import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const listingViolationSummaryHandler = new Hono().get(
  '/listing_violation_summary',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ compliance_type: Schema.optionalKey(Schema.String) }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'x-ebay-c-marketplace-id': Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
