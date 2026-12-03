import { t, type UnwrapSchema } from 'elysia'

export const ActionExportclientvpnclientconfigurationModel = {
  GET_ExportClientVpnClientConfigurationQuery: t.Object({
    ClientVpnEndpointId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('ExportClientVpnClientConfiguration'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ExportClientVpnClientConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ExportClientVpnClientConfigurationQuery: t.Object({
    Action: t.Literal('ExportClientVpnClientConfiguration'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ExportClientVpnClientConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionExportclientvpnclientconfigurationModel = {
  [k in keyof typeof ActionExportclientvpnclientconfigurationModel]: UnwrapSchema<
    (typeof ActionExportclientvpnclientconfigurationModel)[k]
  >
}
