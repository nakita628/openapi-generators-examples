import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribeipamresourcediscoveryassociationsModel = {
  GET_DescribeIpamResourceDiscoveryAssociationsQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    IpamResourceDiscoveryAssociationId: t.Optional(t.Array(t.String())),
    NextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.Integer({ minimum: 5, maximum: 1000 })),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    Action: t.Literal('DescribeIpamResourceDiscoveryAssociations'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeIpamResourceDiscoveryAssociationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeIpamResourceDiscoveryAssociationsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeIpamResourceDiscoveryAssociations'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeIpamResourceDiscoveryAssociationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeipamresourcediscoveryassociationsModel = {
  [k in keyof typeof ActionDescribeipamresourcediscoveryassociationsModel]: UnwrapSchema<
    (typeof ActionDescribeipamresourcediscoveryassociationsModel)[k]
  >
}
