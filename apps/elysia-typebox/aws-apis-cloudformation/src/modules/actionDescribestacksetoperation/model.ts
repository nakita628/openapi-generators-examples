import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribestacksetoperationModel = {
  GET_DescribeStackSetOperationQuery: t.Object({
    StackSetName: t.String(),
    OperationId: t.String({ pattern: '[a-zA-Z0-9][-a-zA-Z0-9]*', minLength: 1, maxLength: 128 }),
    CallAs: t.Optional(t.UnionEnum(['SELF', 'DELEGATED_ADMIN'], { default: undefined })),
    Action: t.Literal('DescribeStackSetOperation'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_DescribeStackSetOperationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeStackSetOperationQuery: t.Object({
    Action: t.Literal('DescribeStackSetOperation'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_DescribeStackSetOperationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribestacksetoperationModel = {
  [k in keyof typeof ActionDescribestacksetoperationModel]: UnwrapSchema<
    (typeof ActionDescribestacksetoperationModel)[k]
  >
}
