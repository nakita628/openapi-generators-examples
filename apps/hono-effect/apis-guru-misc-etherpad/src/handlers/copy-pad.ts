import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const copyPadHandler = new Hono()
  .get(
    '/copyPad',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceID: Schema.optionalKey(Schema.String),
          destinationID: Schema.optionalKey(Schema.String),
          force: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/copyPad',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceID: Schema.optionalKey(Schema.String),
          destinationID: Schema.optionalKey(Schema.String),
          force: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
