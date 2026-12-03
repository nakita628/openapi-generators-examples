import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const validationsHandler = new Hono().post(
  '/validations/email',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        email: Schema.String.annotate({
          description: 'The email address that you want to validate.',
        }),
        source: Schema.optionalKey(
          Schema.String.annotate({
            description: 'A one-word classifier for where this validation originated.',
          }),
        ),
      }).annotate({ jsonSchemaExamples: [{ email: 'example@example.com', source: 'signup' }] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
