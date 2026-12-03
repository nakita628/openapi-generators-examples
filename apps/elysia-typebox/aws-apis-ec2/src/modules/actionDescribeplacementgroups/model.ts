import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribeplacementgroupsModel = {
  GET_DescribePlacementGroupsQuery: t.Object({
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    GroupName: t.Optional(t.Array(t.String())),
    GroupId: t.Optional(t.Array(t.String())),
    Action: t.Literal('DescribePlacementGroups'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribePlacementGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribePlacementGroupsQuery: t.Object({
    Action: t.Literal('DescribePlacementGroups'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribePlacementGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeplacementgroupsModel = {
  [k in keyof typeof ActionDescribeplacementgroupsModel]: UnwrapSchema<
    (typeof ActionDescribeplacementgroupsModel)[k]
  >
}
