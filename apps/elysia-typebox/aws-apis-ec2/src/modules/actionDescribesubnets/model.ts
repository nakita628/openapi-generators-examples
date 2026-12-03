import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribesubnetsModel = {
  GET_DescribeSubnetsQuery: t.Object({
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    SubnetId: t.Optional(t.Array(t.String())),
    DryRun: t.Optional(t.Boolean()),
    NextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.Integer({ minimum: 5, maximum: 1000 })),
    Action: t.Literal('DescribeSubnets'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeSubnetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeSubnetsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeSubnets'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeSubnetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribesubnetsModel = {
  [k in keyof typeof ActionDescribesubnetsModel]: UnwrapSchema<
    (typeof ActionDescribesubnetsModel)[k]
  >
}
