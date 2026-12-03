import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const listSavedRevisionsHandler = new Hono()
  .get(
    '/listSavedRevisions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ padID: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/listSavedRevisions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ padID: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
