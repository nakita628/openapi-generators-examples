import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const configHandler = new Hono().get(
  '/config',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        pid: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [21307] })),
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.optionalKey(Schema.String),
        'cdi-version': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
