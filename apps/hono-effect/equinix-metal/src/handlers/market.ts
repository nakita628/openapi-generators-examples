import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const marketHandler = new Hono()
  .get(
    '/market/spot/prices',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          facility: Schema.optionalKey(Schema.String),
          plan: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/market/spot/prices/history',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          facility: Schema.String,
          plan: Schema.String,
          metro: Schema.optionalKey(Schema.String),
          from: Schema.String,
          until: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/market/spot/prices/metros',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metro: Schema.optionalKey(Schema.String),
          plan: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
