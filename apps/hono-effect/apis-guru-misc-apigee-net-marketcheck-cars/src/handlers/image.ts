import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const imageHandler = new Hono().get(
  '/image/cache/car/:listingID/:imageID',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ listingID: Schema.String, imageID: Schema.String })),
  ),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
