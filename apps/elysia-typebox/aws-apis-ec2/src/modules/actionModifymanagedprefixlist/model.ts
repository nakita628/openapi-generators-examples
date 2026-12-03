import { t, type UnwrapSchema } from 'elysia'
import { AddPrefixListEntrySchema, RemovePrefixListEntrySchema } from '../../components/schemas'

export const ActionModifymanagedprefixlistModel = {
  GET_ModifyManagedPrefixListQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    PrefixListId: t.String(),
    CurrentVersion: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    PrefixListName: t.Optional(t.String()),
    AddEntry: t.Optional(t.Array(AddPrefixListEntrySchema, { minItems: 0, maxItems: 100 })),
    RemoveEntry: t.Optional(t.Array(RemovePrefixListEntrySchema, { minItems: 0, maxItems: 100 })),
    MaxEntries: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Action: t.Literal('ModifyManagedPrefixList'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyManagedPrefixListHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyManagedPrefixListQuery: t.Object({
    Action: t.Literal('ModifyManagedPrefixList'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyManagedPrefixListHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifymanagedprefixlistModel = {
  [k in keyof typeof ActionModifymanagedprefixlistModel]: UnwrapSchema<
    (typeof ActionModifymanagedprefixlistModel)[k]
  >
}
