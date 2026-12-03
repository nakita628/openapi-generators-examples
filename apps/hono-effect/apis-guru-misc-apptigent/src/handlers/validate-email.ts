import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const validateEmailHandler = new Hono().post(
  '/ValidateEmail',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        source: Schema.String.annotate({ description: 'String variable or text value' }),
      }).annotate({ jsonSchemaExamples: [{ source: 'some user @ bademail-com' }] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
