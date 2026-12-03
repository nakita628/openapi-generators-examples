import { t, type UnwrapSchema } from 'elysia'

export const ActionGetmanagedprefixlistentriesModel = {
  GET_GetManagedPrefixListEntriesQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    PrefixListId: t.String(),
    TargetVersion: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('GetManagedPrefixListEntries'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_GetManagedPrefixListEntriesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetManagedPrefixListEntriesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('GetManagedPrefixListEntries'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_GetManagedPrefixListEntriesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetmanagedprefixlistentriesModel = {
  [k in keyof typeof ActionGetmanagedprefixlistentriesModel]: UnwrapSchema<
    (typeof ActionGetmanagedprefixlistentriesModel)[k]
  >
}
