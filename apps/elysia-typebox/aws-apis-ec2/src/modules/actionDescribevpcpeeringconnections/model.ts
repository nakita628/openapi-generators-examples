import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribevpcpeeringconnectionsModel = {
  GET_DescribeVpcPeeringConnectionsQuery: t.Object({
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    VpcPeeringConnectionId: t.Optional(t.Array(t.String())),
    NextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.Integer({ minimum: 5, maximum: 1000 })),
    Action: t.Literal('DescribeVpcPeeringConnections'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeVpcPeeringConnectionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeVpcPeeringConnectionsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeVpcPeeringConnections'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeVpcPeeringConnectionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribevpcpeeringconnectionsModel = {
  [k in keyof typeof ActionDescribevpcpeeringconnectionsModel]: UnwrapSchema<
    (typeof ActionDescribevpcpeeringconnectionsModel)[k]
  >
}
