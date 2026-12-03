import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletemanagedprefixlistModel = {
  GET_DeleteManagedPrefixListQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    PrefixListId: t.String(),
    Action: t.Literal('DeleteManagedPrefixList'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteManagedPrefixListHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteManagedPrefixListQuery: t.Object({
    Action: t.Literal('DeleteManagedPrefixList'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteManagedPrefixListHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletemanagedprefixlistModel = {
  [k in keyof typeof ActionDeletemanagedprefixlistModel]: UnwrapSchema<
    (typeof ActionDeletemanagedprefixlistModel)[k]
  >
}
