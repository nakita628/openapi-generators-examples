import { t, type UnwrapSchema } from 'elysia'

export const ActionGetvpnconnectiondevicesampleconfigurationModel = {
  GET_GetVpnConnectionDeviceSampleConfigurationQuery: t.Object({
    VpnConnectionId: t.String(),
    VpnConnectionDeviceTypeId: t.String(),
    InternetKeyExchangeVersion: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('GetVpnConnectionDeviceSampleConfiguration'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_GetVpnConnectionDeviceSampleConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetVpnConnectionDeviceSampleConfigurationQuery: t.Object({
    Action: t.Literal('GetVpnConnectionDeviceSampleConfiguration'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_GetVpnConnectionDeviceSampleConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetvpnconnectiondevicesampleconfigurationModel = {
  [k in keyof typeof ActionGetvpnconnectiondevicesampleconfigurationModel]: UnwrapSchema<
    (typeof ActionGetvpnconnectiondevicesampleconfigurationModel)[k]
  >
}
