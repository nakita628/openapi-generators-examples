import { t, type UnwrapSchema } from 'elysia'

export const ActionAssociateclientvpntargetnetworkModel = {
  GET_AssociateClientVpnTargetNetworkQuery: t.Object({
    ClientVpnEndpointId: t.String(),
    SubnetId: t.String(),
    ClientToken: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('AssociateClientVpnTargetNetwork'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_AssociateClientVpnTargetNetworkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AssociateClientVpnTargetNetworkQuery: t.Object({
    Action: t.Literal('AssociateClientVpnTargetNetwork'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_AssociateClientVpnTargetNetworkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAssociateclientvpntargetnetworkModel = {
  [k in keyof typeof ActionAssociateclientvpntargetnetworkModel]: UnwrapSchema<
    (typeof ActionAssociateclientvpntargetnetworkModel)[k]
  >
}
