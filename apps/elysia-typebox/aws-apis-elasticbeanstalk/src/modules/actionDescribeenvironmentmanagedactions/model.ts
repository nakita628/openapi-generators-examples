import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeenvironmentmanagedactionsModel = {
  GET_DescribeEnvironmentManagedActionsQuery: t.Object({
    EnvironmentName: t.Optional(t.String()),
    EnvironmentId: t.Optional(t.String()),
    Status: t.Optional(
      t.UnionEnum(['Scheduled', 'Pending', 'Running', 'Unknown'], { default: undefined }),
    ),
    Action: t.Literal('DescribeEnvironmentManagedActions'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_DescribeEnvironmentManagedActionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeEnvironmentManagedActionsQuery: t.Object({
    Action: t.Literal('DescribeEnvironmentManagedActions'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_DescribeEnvironmentManagedActionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeenvironmentmanagedactionsModel = {
  [k in keyof typeof ActionDescribeenvironmentmanagedactionsModel]: UnwrapSchema<
    (typeof ActionDescribeenvironmentmanagedactionsModel)[k]
  >
}
