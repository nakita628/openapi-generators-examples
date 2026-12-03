import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const promotionHandler = new Hono()
  .get(
    '/promotion',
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
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/promotion/:promotion_id/get_listing_set',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ promotion_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/promotion/:promotion_id/pause',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ promotion_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/promotion/:promotion_id/resume',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ promotion_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
