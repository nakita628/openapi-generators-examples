import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const setPublicStatusHandler = new Hono()
  .get(
    '/setPublicStatus',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          padID: Schema.optionalKey(Schema.String),
          publicStatus: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setPublicStatus',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          padID: Schema.optionalKey(Schema.String),
          publicStatus: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
