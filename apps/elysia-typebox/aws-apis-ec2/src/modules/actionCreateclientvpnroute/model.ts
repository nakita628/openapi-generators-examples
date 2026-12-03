import { t, type UnwrapSchema } from 'elysia'

export const ActionCreateclientvpnrouteModel = {
  GET_CreateClientVpnRouteQuery: t.Object({
    ClientVpnEndpointId: t.String(),
    DestinationCidrBlock: t.String(),
    TargetVpcSubnetId: t.String(),
    Description: t.Optional(t.String()),
    ClientToken: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('CreateClientVpnRoute'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateClientVpnRouteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateClientVpnRouteQuery: t.Object({
    Action: t.Literal('CreateClientVpnRoute'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateClientVpnRouteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateclientvpnrouteModel = {
  [k in keyof typeof ActionCreateclientvpnrouteModel]: UnwrapSchema<
    (typeof ActionCreateclientvpnrouteModel)[k]
  >
}
