import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribeipamresourcediscoveriesModel = {
  GET_DescribeIpamResourceDiscoveriesQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    IpamResourceDiscoveryId: t.Optional(t.Array(t.String())),
    NextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.Integer({ minimum: 5, maximum: 1000 })),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    Action: t.Literal('DescribeIpamResourceDiscoveries'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeIpamResourceDiscoveriesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeIpamResourceDiscoveriesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeIpamResourceDiscoveries'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeIpamResourceDiscoveriesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeipamresourcediscoveriesModel = {
  [k in keyof typeof ActionDescribeipamresourcediscoveriesModel]: UnwrapSchema<
    (typeof ActionDescribeipamresourcediscoveriesModel)[k]
  >
}
