import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeapplicationversionsModel = {
  GET_DescribeApplicationVersionsQuery: t.Object({
    ApplicationName: t.Optional(t.String({ minLength: 1, maxLength: 100 })),
    VersionLabels: t.Optional(t.Array(t.String({ minLength: 1, maxLength: 100 }))),
    MaxRecords: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeApplicationVersions'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_DescribeApplicationVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeApplicationVersionsQuery: t.Object({
    Action: t.Literal('DescribeApplicationVersions'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_DescribeApplicationVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeapplicationversionsModel = {
  [k in keyof typeof ActionDescribeapplicationversionsModel]: UnwrapSchema<
    (typeof ActionDescribeapplicationversionsModel)[k]
  >
}
