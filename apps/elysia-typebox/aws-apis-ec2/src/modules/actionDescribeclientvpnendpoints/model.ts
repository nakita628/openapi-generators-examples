import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribeclientvpnendpointsModel = {
  GET_DescribeClientVpnEndpointsQuery: t.Object({
    ClientVpnEndpointId: t.Optional(t.Array(t.String())),
    MaxResults: t.Optional(t.Integer({ minimum: 5, maximum: 1000 })),
    NextToken: t.Optional(t.String()),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DescribeClientVpnEndpoints'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeClientVpnEndpointsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeClientVpnEndpointsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeClientVpnEndpoints'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeClientVpnEndpointsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeclientvpnendpointsModel = {
  [k in keyof typeof ActionDescribeclientvpnendpointsModel]: UnwrapSchema<
    (typeof ActionDescribeclientvpnendpointsModel)[k]
  >
}
