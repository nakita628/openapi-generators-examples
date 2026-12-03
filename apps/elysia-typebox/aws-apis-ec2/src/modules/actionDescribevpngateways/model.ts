import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribevpngatewaysModel = {
  GET_DescribeVpnGatewaysQuery: t.Object({
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    VpnGatewayId: t.Optional(t.Array(t.String())),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DescribeVpnGateways'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeVpnGatewaysHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeVpnGatewaysQuery: t.Object({
    Action: t.Literal('DescribeVpnGateways'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeVpnGatewaysHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribevpngatewaysModel = {
  [k in keyof typeof ActionDescribevpngatewaysModel]: UnwrapSchema<
    (typeof ActionDescribevpngatewaysModel)[k]
  >
}
