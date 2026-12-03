import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribestackresourcedriftsModel = {
  GET_DescribeStackResourceDriftsQuery: t.Object({
    StackName: t.String({
      pattern: '([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)',
      minLength: 1,
    }),
    StackResourceDriftStatusFilters: t.Optional(
      t.Array(
        t.UnionEnum(['IN_SYNC', 'MODIFIED', 'DELETED', 'NOT_CHECKED'], { default: undefined }),
        { minItems: 1, maxItems: 4 },
      ),
    ),
    NextToken: t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    Action: t.Literal('DescribeStackResourceDrifts'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_DescribeStackResourceDriftsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeStackResourceDriftsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeStackResourceDrifts'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_DescribeStackResourceDriftsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribestackresourcedriftsModel = {
  [k in keyof typeof ActionDescribestackresourcedriftsModel]: UnwrapSchema<
    (typeof ActionDescribestackresourcedriftsModel)[k]
  >
}
