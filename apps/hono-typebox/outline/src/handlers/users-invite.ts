import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { InviteSchema } from '../components'

export const usersInviteHandler = new Hono().post(
  '/users.invite',
  tbValidator(
    'json',
    Type.Object({
      invites: Type.Array(InviteSchema),
      suppressEmail: Type.Optional(
        Type.Boolean({
          description:
            'If true, the invitation emails will not be sent to the invited users. Defaults to false.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
