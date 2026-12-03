import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribetablerestorestatusModel = {
  GET_DescribeTableRestoreStatusQuery: t.Object({
    ClusterIdentifier: t.Optional(t.String({ maxLength: 2147483647 })),
    TableRestoreRequestId: t.Optional(t.String({ maxLength: 2147483647 })),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Marker: t.Optional(t.String({ maxLength: 2147483647 })),
    Action: t.Literal('DescribeTableRestoreStatus'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_DescribeTableRestoreStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeTableRestoreStatusQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeTableRestoreStatus'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_DescribeTableRestoreStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribetablerestorestatusModel = {
  [k in keyof typeof ActionDescribetablerestorestatusModel]: UnwrapSchema<
    (typeof ActionDescribetablerestorestatusModel)[k]
  >
}
