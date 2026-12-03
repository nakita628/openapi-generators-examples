import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const conversationsKickHandler = new Hono().post(
  '/conversations.kick',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  ),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        channel: Schema.optionalKey(
          Schema.String.annotate({ description: 'ID of conversation to remove user from.' }),
        ),
        user: Schema.optionalKey(Schema.String.annotate({ description: 'User ID to be removed.' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
