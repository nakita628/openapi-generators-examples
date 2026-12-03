import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteusagelimitModel = {
  GET_DeleteUsageLimitQuery: t.Object({
    UsageLimitId: t.String({ maxLength: 2147483647 }),
    Action: t.Literal('DeleteUsageLimit'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_DeleteUsageLimitHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteUsageLimitQuery: t.Object({
    Action: t.Literal('DeleteUsageLimit'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_DeleteUsageLimitHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteusagelimitModel = {
  [k in keyof typeof ActionDeleteusagelimitModel]: UnwrapSchema<
    (typeof ActionDeleteusagelimitModel)[k]
  >
}
