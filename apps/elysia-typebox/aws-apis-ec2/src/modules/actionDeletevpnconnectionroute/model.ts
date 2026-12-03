import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletevpnconnectionrouteModel = {
  GET_DeleteVpnConnectionRouteQuery: t.Object({
    DestinationCidrBlock: t.String(),
    VpnConnectionId: t.String(),
    Action: t.Literal('DeleteVpnConnectionRoute'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteVpnConnectionRouteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteVpnConnectionRouteQuery: t.Object({
    Action: t.Literal('DeleteVpnConnectionRoute'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteVpnConnectionRouteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletevpnconnectionrouteModel = {
  [k in keyof typeof ActionDeletevpnconnectionrouteModel]: UnwrapSchema<
    (typeof ActionDeletevpnconnectionrouteModel)[k]
  >
}
