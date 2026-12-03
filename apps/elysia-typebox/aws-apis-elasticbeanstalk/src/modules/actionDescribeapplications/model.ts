import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeapplicationsModel = {
  GET_DescribeApplicationsQuery: t.Object({
    ApplicationNames: t.Optional(t.Array(t.String({ minLength: 1, maxLength: 100 }))),
    Action: t.Literal('DescribeApplications'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_DescribeApplicationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeApplicationsQuery: t.Object({
    Action: t.Literal('DescribeApplications'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_DescribeApplicationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeapplicationsModel = {
  [k in keyof typeof ActionDescribeapplicationsModel]: UnwrapSchema<
    (typeof ActionDescribeapplicationsModel)[k]
  >
}
