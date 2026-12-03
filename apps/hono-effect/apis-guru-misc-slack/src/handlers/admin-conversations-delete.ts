import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const adminConversationsDeleteHandler = new Hono().post(
  '/admin.conversations.delete',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        channel_id: Schema.String.annotate({ description: 'The channel to delete.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
