import { t, type UnwrapSchema } from 'elysia'

export const SettingsModel = {
  getSettingsTeams202609Query: t.Object({
    after: t.Optional(t.String({ example: null })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
  getSettingsTeams202609TeamIdParams: t.Object({ teamId: t.String({ example: null }) }),
  deleteSettingsTeams202609TeamIdParams: t.Object({ teamId: t.String({ example: null }) }),
  patchSettingsTeams202609TeamIdParams: t.Object({ teamId: t.String({ example: null }) }),
  getSettingsTeams202609TeamIdMembersParams: t.Object({ teamId: t.String({ example: null }) }),
  getSettingsTeams202609TeamIdMembersQuery: t.Object({
    after: t.Optional(t.String({ example: null })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
  postSettingsTeams202609TeamIdMembersParams: t.Object({ teamId: t.String({ example: null }) }),
  postSettingsTeams202609TeamIdMembersBatchParams: t.Object({
    teamId: t.String({ example: null }),
  }),
  deleteSettingsTeams202609TeamIdMembersUserIdParams: t.Object({
    teamId: t.String({ example: null }),
    userId: t.String({ example: null }),
  }),
  deleteSettingsTeams202609TeamIdMembersUserIdQuery: t.Object({
    type: t.Optional(t.UnionEnum(['DEFAULT', 'EXTRA'], { example: null, default: 'DEFAULT' })),
  }),
} as const

export type SettingsModel = {
  [k in keyof typeof SettingsModel]: UnwrapSchema<(typeof SettingsModel)[k]>
}
