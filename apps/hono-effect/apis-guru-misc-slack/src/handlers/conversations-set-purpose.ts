import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const conversationsSetPurposeHandler = new Hono().post(
  '/conversations.setPurpose',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  ),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        channel: Schema.optionalKey(
          Schema.String.annotate({ description: 'Conversation to set the purpose of' }),
        ),
        purpose: Schema.optionalKey(
          Schema.String.annotate({ description: 'A new, specialer purpose' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
