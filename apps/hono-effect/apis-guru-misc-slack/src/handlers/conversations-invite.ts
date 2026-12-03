import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const conversationsInviteHandler = new Hono().post(
  '/conversations.invite',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  ),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        channel: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The ID of the public or private channel to invite user(s) to.',
          }),
        ),
        users: Schema.optionalKey(
          Schema.String.annotate({
            description: 'A comma separated list of user IDs. Up to 1000 users may be listed.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
