import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteclientvpnrouteModel = {
  GET_DeleteClientVpnRouteQuery: t.Object({
    ClientVpnEndpointId: t.String(),
    TargetVpcSubnetId: t.Optional(t.String()),
    DestinationCidrBlock: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteClientVpnRoute'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteClientVpnRouteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteClientVpnRouteQuery: t.Object({
    Action: t.Literal('DeleteClientVpnRoute'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteClientVpnRouteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteclientvpnrouteModel = {
  [k in keyof typeof ActionDeleteclientvpnrouteModel]: UnwrapSchema<
    (typeof ActionDeleteclientvpnrouteModel)[k]
  >
}
