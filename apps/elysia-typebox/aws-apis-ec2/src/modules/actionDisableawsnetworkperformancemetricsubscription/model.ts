import { t, type UnwrapSchema } from 'elysia'

export const ActionDisableawsnetworkperformancemetricsubscriptionModel = {
  GET_DisableAwsNetworkPerformanceMetricSubscriptionQuery: t.Object({
    Source: t.Optional(t.String()),
    Destination: t.Optional(t.String()),
    Metric: t.Optional(t.Literal('aggregate-latency')),
    Statistic: t.Optional(t.Literal('p50')),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DisableAwsNetworkPerformanceMetricSubscription'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DisableAwsNetworkPerformanceMetricSubscriptionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DisableAwsNetworkPerformanceMetricSubscriptionQuery: t.Object({
    Action: t.Literal('DisableAwsNetworkPerformanceMetricSubscription'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DisableAwsNetworkPerformanceMetricSubscriptionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDisableawsnetworkperformancemetricsubscriptionModel = {
  [k in keyof typeof ActionDisableawsnetworkperformancemetricsubscriptionModel]: UnwrapSchema<
    (typeof ActionDisableawsnetworkperformancemetricsubscriptionModel)[k]
  >
}
