import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyvpnconnectionModel = {
  GET_ModifyVpnConnectionQuery: t.Object({
    VpnConnectionId: t.String(),
    TransitGatewayId: t.Optional(t.String()),
    CustomerGatewayId: t.Optional(t.String()),
    VpnGatewayId: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('ModifyVpnConnection'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyVpnConnectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyVpnConnectionQuery: t.Object({
    Action: t.Literal('ModifyVpnConnection'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyVpnConnectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyvpnconnectionModel = {
  [k in keyof typeof ActionModifyvpnconnectionModel]: UnwrapSchema<
    (typeof ActionModifyvpnconnectionModel)[k]
  >
}
