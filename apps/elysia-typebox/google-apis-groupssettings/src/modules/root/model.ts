import { t, type UnwrapSchema } from 'elysia'

export const RootModel = {
  groupsSettingsGroupsGetParams: t.Object({ groupUniqueId: t.String() }),
  groupsSettingsGroupsGetQuery: t.Object({
    alt: t.Optional(t.UnionEnum(['atom', 'json'], { default: undefined })),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
  groupsSettingsGroupsUpdateParams: t.Object({ groupUniqueId: t.String() }),
  groupsSettingsGroupsUpdateQuery: t.Object({
    alt: t.Optional(t.UnionEnum(['atom', 'json'], { default: undefined })),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
  groupsSettingsGroupsPatchParams: t.Object({ groupUniqueId: t.String() }),
  groupsSettingsGroupsPatchQuery: t.Object({
    alt: t.Optional(t.UnionEnum(['atom', 'json'], { default: undefined })),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
