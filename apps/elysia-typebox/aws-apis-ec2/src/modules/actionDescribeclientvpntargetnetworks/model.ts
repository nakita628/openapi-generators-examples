import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribeclientvpntargetnetworksModel = {
  GET_DescribeClientVpnTargetNetworksQuery: t.Object({
    ClientVpnEndpointId: t.String(),
    AssociationIds: t.Optional(t.Array(t.String())),
    MaxResults: t.Optional(t.Integer({ minimum: 5, maximum: 1000 })),
    NextToken: t.Optional(t.String()),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DescribeClientVpnTargetNetworks'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeClientVpnTargetNetworksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeClientVpnTargetNetworksQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeClientVpnTargetNetworks'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeClientVpnTargetNetworksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeclientvpntargetnetworksModel = {
  [k in keyof typeof ActionDescribeclientvpntargetnetworksModel]: UnwrapSchema<
    (typeof ActionDescribeclientvpntargetnetworksModel)[k]
  >
}
