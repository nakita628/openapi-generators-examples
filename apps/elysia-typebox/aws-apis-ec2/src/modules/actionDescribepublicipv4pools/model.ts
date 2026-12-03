import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribepublicipv4poolsModel = {
  GET_DescribePublicIpv4PoolsQuery: t.Object({
    PoolId: t.Optional(t.Array(t.String())),
    NextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 10 })),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    Action: t.Literal('DescribePublicIpv4Pools'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribePublicIpv4PoolsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribePublicIpv4PoolsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribePublicIpv4Pools'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribePublicIpv4PoolsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribepublicipv4poolsModel = {
  [k in keyof typeof ActionDescribepublicipv4poolsModel]: UnwrapSchema<
    (typeof ActionDescribepublicipv4poolsModel)[k]
  >
}
