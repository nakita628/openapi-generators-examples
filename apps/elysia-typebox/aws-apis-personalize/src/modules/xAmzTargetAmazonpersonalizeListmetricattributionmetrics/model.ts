import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonpersonalizeListmetricattributionmetricsModel = {
  ListMetricAttributionMetricsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListMetricAttributionMetricsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonPersonalize.ListMetricAttributionMetrics'),
  }),
} as const

export type XAmzTargetAmazonpersonalizeListmetricattributionmetricsModel = {
  [k in keyof typeof XAmzTargetAmazonpersonalizeListmetricattributionmetricsModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonpersonalizeListmetricattributionmetricsModel)[k]
  >
}
