import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InviteSchema } from '../components'

export const usersInviteHandler = new Hono().post(
  '/users.invite',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        invites: Schema.Array(InviteSchema),
        suppressEmail: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If true, the invitation emails will not be sent to the invited users. Defaults to false.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
