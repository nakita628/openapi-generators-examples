import { t, type UnwrapSchema } from 'elysia'

export const ActionGetvpnconnectiondevicetypesModel = {
  GET_GetVpnConnectionDeviceTypesQuery: t.Object({
    MaxResults: t.Optional(t.Integer({ minimum: 200, maximum: 1000 })),
    NextToken: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('GetVpnConnectionDeviceTypes'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_GetVpnConnectionDeviceTypesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetVpnConnectionDeviceTypesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('GetVpnConnectionDeviceTypes'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_GetVpnConnectionDeviceTypesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetvpnconnectiondevicetypesModel = {
  [k in keyof typeof ActionGetvpnconnectiondevicetypesModel]: UnwrapSchema<
    (typeof ActionGetvpnconnectiondevicetypesModel)[k]
  >
}
