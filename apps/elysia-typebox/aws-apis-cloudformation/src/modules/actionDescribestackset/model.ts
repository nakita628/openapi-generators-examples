import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribestacksetModel = {
  GET_DescribeStackSetQuery: t.Object({
    StackSetName: t.String(),
    CallAs: t.Optional(t.UnionEnum(['SELF', 'DELEGATED_ADMIN'], { default: undefined })),
    Action: t.Literal('DescribeStackSet'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_DescribeStackSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeStackSetQuery: t.Object({
    Action: t.Literal('DescribeStackSet'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_DescribeStackSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribestacksetModel = {
  [k in keyof typeof ActionDescribestacksetModel]: UnwrapSchema<
    (typeof ActionDescribestacksetModel)[k]
  >
}
