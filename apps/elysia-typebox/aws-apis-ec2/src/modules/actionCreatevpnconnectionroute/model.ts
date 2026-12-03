import { t, type UnwrapSchema } from 'elysia'

export const ActionCreatevpnconnectionrouteModel = {
  GET_CreateVpnConnectionRouteQuery: t.Object({
    DestinationCidrBlock: t.String(),
    VpnConnectionId: t.String(),
    Action: t.Literal('CreateVpnConnectionRoute'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateVpnConnectionRouteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateVpnConnectionRouteQuery: t.Object({
    Action: t.Literal('CreateVpnConnectionRoute'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateVpnConnectionRouteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatevpnconnectionrouteModel = {
  [k in keyof typeof ActionCreatevpnconnectionrouteModel]: UnwrapSchema<
    (typeof ActionCreatevpnconnectionrouteModel)[k]
  >
}
