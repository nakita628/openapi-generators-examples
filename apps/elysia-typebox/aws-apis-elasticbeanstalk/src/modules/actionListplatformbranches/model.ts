import { t, type UnwrapSchema } from 'elysia'
import { SearchFilterSchema } from '../../components/schemas'

export const ActionListplatformbranchesModel = {
  GET_ListPlatformBranchesQuery: t.Object({
    Filters: t.Optional(t.Array(SearchFilterSchema)),
    MaxRecords: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListPlatformBranches'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_ListPlatformBranchesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListPlatformBranchesQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListPlatformBranches'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_ListPlatformBranchesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListplatformbranchesModel = {
  [k in keyof typeof ActionListplatformbranchesModel]: UnwrapSchema<
    (typeof ActionListplatformbranchesModel)[k]
  >
}
