import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyusagelimitModel = {
  GET_ModifyUsageLimitQuery: t.Object({
    UsageLimitId: t.String({ maxLength: 2147483647 }),
    Amount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    BreachAction: t.Optional(
      t.UnionEnum(['log', 'emit-metric', 'disable'], { default: undefined }),
    ),
    Action: t.Literal('ModifyUsageLimit'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_ModifyUsageLimitHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyUsageLimitQuery: t.Object({
    Action: t.Literal('ModifyUsageLimit'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_ModifyUsageLimitHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyusagelimitModel = {
  [k in keyof typeof ActionModifyusagelimitModel]: UnwrapSchema<
    (typeof ActionModifyusagelimitModel)[k]
  >
}
