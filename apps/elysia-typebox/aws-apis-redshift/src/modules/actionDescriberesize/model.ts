import { t, type UnwrapSchema } from 'elysia'

export const ActionDescriberesizeModel = {
  GET_DescribeResizeQuery: t.Object({
    ClusterIdentifier: t.String({ maxLength: 2147483647 }),
    Action: t.Literal('DescribeResize'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_DescribeResizeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeResizeQuery: t.Object({
    Action: t.Literal('DescribeResize'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_DescribeResizeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescriberesizeModel = {
  [k in keyof typeof ActionDescriberesizeModel]: UnwrapSchema<(typeof ActionDescriberesizeModel)[k]>
}
