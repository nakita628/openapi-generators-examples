import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionCreateusagelimitModel = {
  GET_CreateUsageLimitQuery: t.Object({
    ClusterIdentifier: t.String({ maxLength: 2147483647 }),
    FeatureType: t.UnionEnum(['spectrum', 'concurrency-scaling', 'cross-region-datasharing'], {
      default: undefined,
    }),
    LimitType: t.UnionEnum(['time', 'data-scanned'], { default: undefined }),
    Amount: t.Integer({ maximum: 9007199254740991 }),
    Period: t.Optional(t.UnionEnum(['daily', 'weekly', 'monthly'], { default: undefined })),
    BreachAction: t.Optional(
      t.UnionEnum(['log', 'emit-metric', 'disable'], { default: undefined }),
    ),
    Tags: t.Optional(t.Array(t.Intersect([TagSchema, t.Unknown()]))),
    Action: t.Literal('CreateUsageLimit'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_CreateUsageLimitHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateUsageLimitQuery: t.Object({
    Action: t.Literal('CreateUsageLimit'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_CreateUsageLimitHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateusagelimitModel = {
  [k in keyof typeof ActionCreateusagelimitModel]: UnwrapSchema<
    (typeof ActionCreateusagelimitModel)[k]
  >
}
