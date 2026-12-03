import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetLogs20140328DescribesubscriptionfiltersModel = {
  DescribeSubscriptionFiltersQuery: t.Object({
    limit: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  DescribeSubscriptionFiltersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Logs_20140328.DescribeSubscriptionFilters'),
  }),
} as const

export type XAmzTargetLogs20140328DescribesubscriptionfiltersModel = {
  [k in keyof typeof XAmzTargetLogs20140328DescribesubscriptionfiltersModel]: UnwrapSchema<
    (typeof XAmzTargetLogs20140328DescribesubscriptionfiltersModel)[k]
  >
}
