import { t, type UnwrapSchema } from 'elysia'

export const UserModel = {
  getUserEmailsByEmailParams: t.Object({ email: t.String() }),
  getUserWorkspacesQuery: t.Object({
    sort: t.Optional(t.String()),
    administrator: t.Optional(t.Boolean()),
  }),
  getUserWorkspacesByWorkspacePermissionParams: t.Object({ workspace: t.String() }),
  getUserWorkspacesByWorkspacePermissionsRepositoriesParams: t.Object({ workspace: t.String() }),
  getUserWorkspacesByWorkspacePermissionsRepositoriesQuery: t.Object({
    q: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
} as const

export type UserModel = { [k in keyof typeof UserModel]: UnwrapSchema<(typeof UserModel)[k]> }
