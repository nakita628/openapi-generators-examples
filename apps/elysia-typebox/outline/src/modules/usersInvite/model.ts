import { t, type UnwrapSchema } from 'elysia'
import { InviteSchema, UserSchema } from '../../components/schemas'

export const UsersInviteModel = {
  usersInviteBody: t.Object({
    invites: t.Array(InviteSchema),
    suppressEmail: t.Optional(
      t.Boolean({
        description:
          'If true, the invitation emails will not be sent to the invited users. Defaults to false.',
      }),
    ),
  }),
  usersInviteResponse200: t.Object({
    data: t.Optional(
      t.Object({ sent: t.Optional(t.Array(InviteSchema)), users: t.Optional(t.Array(UserSchema)) }),
    ),
  }),
  usersInviteResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type UsersInviteModel = {
  [k in keyof typeof UsersInviteModel]: UnwrapSchema<(typeof UsersInviteModel)[k]>
}
