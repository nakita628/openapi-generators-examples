import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeenvironmentmanagedactionhistoryModel = {
  GET_DescribeEnvironmentManagedActionHistoryQuery: t.Object({
    EnvironmentId: t.Optional(t.String()),
    EnvironmentName: t.Optional(t.String({ minLength: 4, maxLength: 40 })),
    NextToken: t.Optional(t.String()),
    MaxItems: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    Action: t.Literal('DescribeEnvironmentManagedActionHistory'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_DescribeEnvironmentManagedActionHistoryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeEnvironmentManagedActionHistoryQuery: t.Object({
    MaxItems: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeEnvironmentManagedActionHistory'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_DescribeEnvironmentManagedActionHistoryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeenvironmentmanagedactionhistoryModel = {
  [k in keyof typeof ActionDescribeenvironmentmanagedactionhistoryModel]: UnwrapSchema<
    (typeof ActionDescribeenvironmentmanagedactionhistoryModel)[k]
  >
}
