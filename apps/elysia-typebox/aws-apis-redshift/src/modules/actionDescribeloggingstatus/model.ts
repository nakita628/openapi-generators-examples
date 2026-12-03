import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeloggingstatusModel = {
  GET_DescribeLoggingStatusQuery: t.Object({
    ClusterIdentifier: t.String({ maxLength: 2147483647 }),
    Action: t.Literal('DescribeLoggingStatus'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_DescribeLoggingStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeLoggingStatusQuery: t.Object({
    Action: t.Literal('DescribeLoggingStatus'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_DescribeLoggingStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeloggingstatusModel = {
  [k in keyof typeof ActionDescribeloggingstatusModel]: UnwrapSchema<
    (typeof ActionDescribeloggingstatusModel)[k]
  >
}
