import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeaccountlimitsModel = {
  GET_DescribeAccountLimitsQuery: t.Object({
    NextToken: t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    Action: t.Literal('DescribeAccountLimits'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_DescribeAccountLimitsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeAccountLimitsQuery: t.Object({
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeAccountLimits'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_DescribeAccountLimitsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeaccountlimitsModel = {
  [k in keyof typeof ActionDescribeaccountlimitsModel]: UnwrapSchema<
    (typeof ActionDescribeaccountlimitsModel)[k]
  >
}
