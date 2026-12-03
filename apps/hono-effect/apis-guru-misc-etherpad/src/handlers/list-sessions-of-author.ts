import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const listSessionsOfAuthorHandler = new Hono()
  .get(
    '/listSessionsOfAuthor',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ authorID: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/listSessionsOfAuthor',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ authorID: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
