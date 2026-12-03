import { t, type UnwrapSchema } from 'elysia'
import { AddPrefixListEntrySchema, TagSpecificationSchema } from '../../components/schemas'

export const ActionCreatemanagedprefixlistModel = {
  GET_CreateManagedPrefixListQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    PrefixListName: t.String(),
    Entry: t.Optional(t.Array(AddPrefixListEntrySchema, { minItems: 0, maxItems: 100 })),
    MaxEntries: t.Integer({ maximum: 9007199254740991 }),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    AddressFamily: t.String(),
    ClientToken: t.Optional(t.String()),
    Action: t.Literal('CreateManagedPrefixList'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateManagedPrefixListHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateManagedPrefixListQuery: t.Object({
    Action: t.Literal('CreateManagedPrefixList'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateManagedPrefixListHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatemanagedprefixlistModel = {
  [k in keyof typeof ActionCreatemanagedprefixlistModel]: UnwrapSchema<
    (typeof ActionCreatemanagedprefixlistModel)[k]
  >
}
