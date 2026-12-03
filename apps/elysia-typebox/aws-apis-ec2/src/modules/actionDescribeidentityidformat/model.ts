import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeidentityidformatModel = {
  GET_DescribeIdentityIdFormatQuery: t.Object({
    PrincipalArn: t.String(),
    Resource: t.Optional(t.String()),
    Action: t.Literal('DescribeIdentityIdFormat'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeIdentityIdFormatHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeIdentityIdFormatQuery: t.Object({
    Action: t.Literal('DescribeIdentityIdFormat'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeIdentityIdFormatHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeidentityidformatModel = {
  [k in keyof typeof ActionDescribeidentityidformatModel]: UnwrapSchema<
    (typeof ActionDescribeidentityidformatModel)[k]
  >
}
