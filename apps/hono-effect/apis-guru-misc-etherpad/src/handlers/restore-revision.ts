import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const restoreRevisionHandler = new Hono()
  .get(
    '/restoreRevision',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          padID: Schema.optionalKey(Schema.String),
          rev: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/restoreRevision',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          padID: Schema.optionalKey(Schema.String),
          rev: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
