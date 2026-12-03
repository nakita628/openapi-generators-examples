import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const createAuthorIfNotExistsForHandler = new Hono()
  .get(
    '/createAuthorIfNotExistsFor',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorMapper: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/createAuthorIfNotExistsFor',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorMapper: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
