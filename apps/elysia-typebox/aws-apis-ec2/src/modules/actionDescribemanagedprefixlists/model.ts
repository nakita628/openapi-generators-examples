import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribemanagedprefixlistsModel = {
  GET_DescribeManagedPrefixListsQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    NextToken: t.Optional(t.String()),
    PrefixListId: t.Optional(t.Array(t.String())),
    Action: t.Literal('DescribeManagedPrefixLists'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeManagedPrefixListsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeManagedPrefixListsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeManagedPrefixLists'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeManagedPrefixListsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribemanagedprefixlistsModel = {
  [k in keyof typeof ActionDescribemanagedprefixlistsModel]: UnwrapSchema<
    (typeof ActionDescribemanagedprefixlistsModel)[k]
  >
}
