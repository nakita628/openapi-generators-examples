import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const adminConversationsInviteHandler = new Hono().post(
  '/admin.conversations.invite',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        channel_id: Schema.String.annotate({
          description: 'The channel that the users will be invited to.',
        }),
        user_ids: Schema.String.annotate({ description: 'The users to invite.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
