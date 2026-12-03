import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribeverifiedaccessgroupsModel = {
  GET_DescribeVerifiedAccessGroupsQuery: t.Object({
    VerifiedAccessGroupId: t.Optional(t.Array(t.String())),
    VerifiedAccessInstanceId: t.Optional(t.String()),
    MaxResults: t.Optional(t.Integer({ minimum: 5, maximum: 1000 })),
    NextToken: t.Optional(t.String()),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DescribeVerifiedAccessGroups'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeVerifiedAccessGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeVerifiedAccessGroupsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeVerifiedAccessGroups'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeVerifiedAccessGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeverifiedaccessgroupsModel = {
  [k in keyof typeof ActionDescribeverifiedaccessgroupsModel]: UnwrapSchema<
    (typeof ActionDescribeverifiedaccessgroupsModel)[k]
  >
}
