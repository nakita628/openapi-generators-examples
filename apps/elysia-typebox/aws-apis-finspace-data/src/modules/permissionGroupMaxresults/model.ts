import { t, type UnwrapSchema } from 'elysia'

export const PermissionGroupMaxresultsModel = {
  ListPermissionGroupsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Integer({ minimum: 1, maximum: 100 }),
  }),
  ListPermissionGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type PermissionGroupMaxresultsModel = {
  [k in keyof typeof PermissionGroupMaxresultsModel]: UnwrapSchema<
    (typeof PermissionGroupMaxresultsModel)[k]
  >
}
