import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const avatarHandler = new Hono().get(
  '/avatar/contact/:contactId',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ contactId: Schema.String }))),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        rc_uid: Schema.optionalKey(Schema.String),
        rc_token: Schema.optionalKey(Schema.String),
        format: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['png'] })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
