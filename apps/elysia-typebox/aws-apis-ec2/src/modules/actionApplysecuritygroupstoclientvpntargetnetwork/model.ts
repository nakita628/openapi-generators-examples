import { t, type UnwrapSchema } from 'elysia'

export const ActionApplysecuritygroupstoclientvpntargetnetworkModel = {
  GET_ApplySecurityGroupsToClientVpnTargetNetworkQuery: t.Object({
    ClientVpnEndpointId: t.String(),
    VpcId: t.String(),
    SecurityGroupId: t.Array(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('ApplySecurityGroupsToClientVpnTargetNetwork'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ApplySecurityGroupsToClientVpnTargetNetworkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ApplySecurityGroupsToClientVpnTargetNetworkQuery: t.Object({
    Action: t.Literal('ApplySecurityGroupsToClientVpnTargetNetwork'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ApplySecurityGroupsToClientVpnTargetNetworkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionApplysecuritygroupstoclientvpntargetnetworkModel = {
  [k in keyof typeof ActionApplysecuritygroupstoclientvpntargetnetworkModel]: UnwrapSchema<
    (typeof ActionApplysecuritygroupstoclientvpntargetnetworkModel)[k]
  >
}
