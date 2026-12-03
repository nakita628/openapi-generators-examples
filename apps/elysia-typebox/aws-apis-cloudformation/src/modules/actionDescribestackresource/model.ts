import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribestackresourceModel = {
  GET_DescribeStackResourceQuery: t.Object({
    StackName: t.String(),
    LogicalResourceId: t.String(),
    Action: t.Literal('DescribeStackResource'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_DescribeStackResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeStackResourceQuery: t.Object({
    Action: t.Literal('DescribeStackResource'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_DescribeStackResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribestackresourceModel = {
  [k in keyof typeof ActionDescribestackresourceModel]: UnwrapSchema<
    (typeof ActionDescribestackresourceModel)[k]
  >
}
