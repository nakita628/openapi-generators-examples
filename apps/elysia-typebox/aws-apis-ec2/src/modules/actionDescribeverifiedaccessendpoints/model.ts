import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribeverifiedaccessendpointsModel = {
  GET_DescribeVerifiedAccessEndpointsQuery: t.Object({
    VerifiedAccessEndpointId: t.Optional(t.Array(t.String())),
    VerifiedAccessInstanceId: t.Optional(t.String()),
    VerifiedAccessGroupId: t.Optional(t.String()),
    MaxResults: t.Optional(t.Integer({ minimum: 5, maximum: 1000 })),
    NextToken: t.Optional(t.String()),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DescribeVerifiedAccessEndpoints'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeVerifiedAccessEndpointsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeVerifiedAccessEndpointsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeVerifiedAccessEndpoints'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeVerifiedAccessEndpointsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeverifiedaccessendpointsModel = {
  [k in keyof typeof ActionDescribeverifiedaccessendpointsModel]: UnwrapSchema<
    (typeof ActionDescribeverifiedaccessendpointsModel)[k]
  >
}
