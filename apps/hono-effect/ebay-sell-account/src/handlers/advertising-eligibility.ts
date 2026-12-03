import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const advertisingEligibilityHandler = new Hono().get(
  '/advertising_eligibility',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ program_types: Schema.optionalKey(Schema.String) })),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'x-ebay-c-marketplace-id': Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
