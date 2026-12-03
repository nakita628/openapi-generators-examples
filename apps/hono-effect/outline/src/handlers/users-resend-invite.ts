import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const usersResendInviteHandler = new Hono().post(
  '/users.resendInvite',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Identifier for the invited user.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
