import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const createSessionHandler = new Hono()
  .get(
    '/createSession',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupID: Schema.optionalKey(Schema.String),
          authorID: Schema.optionalKey(Schema.String),
          validUntil: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/createSession',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupID: Schema.optionalKey(Schema.String),
          authorID: Schema.optionalKey(Schema.String),
          validUntil: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
