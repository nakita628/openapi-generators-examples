import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const certificationsHandler = new Hono().get(
  '/certifications/:type',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literals(['movies', 'shows']) })),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'trakt-api-version': Schema.optionalKey(Schema.String),
        'trakt-api-key': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
