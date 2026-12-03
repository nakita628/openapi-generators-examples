import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribevpnconnectionsModel = {
  GET_DescribeVpnConnectionsQuery: t.Object({
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    VpnConnectionId: t.Optional(t.Array(t.String())),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DescribeVpnConnections'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeVpnConnectionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeVpnConnectionsQuery: t.Object({
    Action: t.Literal('DescribeVpnConnections'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeVpnConnectionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribevpnconnectionsModel = {
  [k in keyof typeof ActionDescribevpnconnectionsModel]: UnwrapSchema<
    (typeof ActionDescribevpnconnectionsModel)[k]
  >
}
