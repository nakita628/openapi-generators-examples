import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { FindListingRecommendationRequestSchema } from '../components'

export const findHandler = new Hono().post(
  '/find',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        filter: Schema.optionalKey(Schema.String),
        limit: Schema.optionalKey(Schema.String),
        offset: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'x-ebay-c-marketplace-id': Schema.String })),
  ),
  sValidator('json', Schema.toStandardSchemaV1(FindListingRecommendationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
