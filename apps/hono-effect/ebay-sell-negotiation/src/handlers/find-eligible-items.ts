import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const findEligibleItemsHandler = new Hono().get(
  '/find_eligible_items',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        limit: Schema.optionalKey(Schema.String),
        offset: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'x-ebay-c-marketplace-id': Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
