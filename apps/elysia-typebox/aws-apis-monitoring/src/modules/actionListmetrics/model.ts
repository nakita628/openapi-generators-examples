import { t, type UnwrapSchema } from 'elysia'
import { DimensionFilterSchema } from '../../components/schemas'

export const ActionListmetricsModel = {
  GET_ListMetricsQuery: t.Object({
    Namespace: t.Optional(t.String({ pattern: '[^:].*', minLength: 1, maxLength: 255 })),
    MetricName: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    Dimensions: t.Optional(t.Array(DimensionFilterSchema, { maxItems: 10 })),
    NextToken: t.Optional(t.String()),
    RecentlyActive: t.Optional(t.Literal('PT3H')),
    IncludeLinkedAccounts: t.Optional(t.Boolean()),
    OwningAccount: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    Action: t.Literal('ListMetrics'),
    Version: t.Literal('2010-08-01'),
  }),
  GET_ListMetricsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListMetricsQuery: t.Object({
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListMetrics'),
    Version: t.Literal('2010-08-01'),
  }),
  POST_ListMetricsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListmetricsModel = {
  [k in keyof typeof ActionListmetricsModel]: UnwrapSchema<(typeof ActionListmetricsModel)[k]>
}
