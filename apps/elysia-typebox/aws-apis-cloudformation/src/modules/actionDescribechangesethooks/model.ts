import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribechangesethooksModel = {
  GET_DescribeChangeSetHooksQuery: t.Object({
    ChangeSetName: t.String({
      pattern: '[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:/]*',
      minLength: 1,
      maxLength: 1600,
    }),
    StackName: t.Optional(
      t.String({
        pattern: '([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)',
        minLength: 1,
      }),
    ),
    NextToken: t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    LogicalResourceId: t.Optional(t.String()),
    Action: t.Literal('DescribeChangeSetHooks'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_DescribeChangeSetHooksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeChangeSetHooksQuery: t.Object({
    Action: t.Literal('DescribeChangeSetHooks'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_DescribeChangeSetHooksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribechangesethooksModel = {
  [k in keyof typeof ActionDescribechangesethooksModel]: UnwrapSchema<
    (typeof ActionDescribechangesethooksModel)[k]
  >
}
