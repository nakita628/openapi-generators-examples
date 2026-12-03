import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const getHtmlHandler = new Hono()
  .get(
    '/getHTML',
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
    '/getHTML',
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
