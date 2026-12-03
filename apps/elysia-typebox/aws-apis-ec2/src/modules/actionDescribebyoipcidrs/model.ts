import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribebyoipcidrsModel = {
  GET_DescribeByoipCidrsQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    MaxResults: t.Integer({ minimum: 1, maximum: 100 }),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeByoipCidrs'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeByoipCidrsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeByoipCidrsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeByoipCidrs'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeByoipCidrsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribebyoipcidrsModel = {
  [k in keyof typeof ActionDescribebyoipcidrsModel]: UnwrapSchema<
    (typeof ActionDescribebyoipcidrsModel)[k]
  >
}
