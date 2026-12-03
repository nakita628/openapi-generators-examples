import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazondmsv20160101DescribeeventsubscriptionsModel = {
  DescribeEventSubscriptionsQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
  }),
  DescribeEventSubscriptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonDMSv20160101.DescribeEventSubscriptions'),
  }),
} as const

export type XAmzTargetAmazondmsv20160101DescribeeventsubscriptionsModel = {
  [k in keyof typeof XAmzTargetAmazondmsv20160101DescribeeventsubscriptionsModel]: UnwrapSchema<
    (typeof XAmzTargetAmazondmsv20160101DescribeeventsubscriptionsModel)[k]
  >
}
