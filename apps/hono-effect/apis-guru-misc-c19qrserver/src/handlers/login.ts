import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const loginHandler = new Hono().post(
  '/login',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        email: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['aijaz@example.org'] }),
        ),
        password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['hunter2'] })),
        source: Schema.optionalKey(Schema.Literals(['iOS', 'android', 'web'])),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
