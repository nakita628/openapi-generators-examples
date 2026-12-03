import { t, type UnwrapSchema } from 'elysia'

export const UsersResendinviteModel = {
  usersResendInviteBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Identifier for the invited user.' }),
  }),
  usersResendInviteResponse200: t.Object({ success: t.Optional(t.Boolean({ example: true })) }),
  usersResendInviteResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type UsersResendinviteModel = {
  [k in keyof typeof UsersResendinviteModel]: UnwrapSchema<(typeof UsersResendinviteModel)[k]>
}
