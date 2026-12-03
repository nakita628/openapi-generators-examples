import { t, type UnwrapSchema } from 'elysia'

export const UserModel = {
  getUserEmailsByEmailParams: t.Object({ email: t.String() }),
  getUserPermissionsRepositoriesQuery: t.Object({
    q: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  getUserPermissionsWorkspacesQuery: t.Object({
    q: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
} as const

export type UserModel = { [k in keyof typeof UserModel]: UnwrapSchema<(typeof UserModel)[k]> }
