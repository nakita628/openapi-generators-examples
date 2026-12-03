import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribeawsnetworkperformancemetricsubscriptionsModel = {
  GET_DescribeAwsNetworkPerformanceMetricSubscriptionsQuery: t.Object({
    MaxResults: t.Optional(t.Integer({ minimum: 0, maximum: 100 })),
    NextToken: t.Optional(t.String()),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DescribeAwsNetworkPerformanceMetricSubscriptions'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeAwsNetworkPerformanceMetricSubscriptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeAwsNetworkPerformanceMetricSubscriptionsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeAwsNetworkPerformanceMetricSubscriptions'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeAwsNetworkPerformanceMetricSubscriptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeawsnetworkperformancemetricsubscriptionsModel = {
  [k in keyof typeof ActionDescribeawsnetworkperformancemetricsubscriptionsModel]: UnwrapSchema<
    (typeof ActionDescribeawsnetworkperformancemetricsubscriptionsModel)[k]
  >
}
