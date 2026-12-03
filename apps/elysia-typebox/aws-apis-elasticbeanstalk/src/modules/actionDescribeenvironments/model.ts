import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeenvironmentsModel = {
  GET_DescribeEnvironmentsQuery: t.Object({
    ApplicationName: t.Optional(t.String({ minLength: 1, maxLength: 100 })),
    VersionLabel: t.Optional(t.String({ minLength: 1, maxLength: 100 })),
    EnvironmentIds: t.Optional(t.Array(t.String())),
    EnvironmentNames: t.Optional(t.Array(t.String({ minLength: 4, maxLength: 40 }))),
    IncludeDeleted: t.Optional(t.Boolean()),
    IncludedDeletedBackTo: t.Optional(t.Date()),
    MaxRecords: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeEnvironments'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_DescribeEnvironmentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeEnvironmentsQuery: t.Object({
    Action: t.Literal('DescribeEnvironments'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_DescribeEnvironmentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeenvironmentsModel = {
  [k in keyof typeof ActionDescribeenvironmentsModel]: UnwrapSchema<
    (typeof ActionDescribeenvironmentsModel)[k]
  >
}
