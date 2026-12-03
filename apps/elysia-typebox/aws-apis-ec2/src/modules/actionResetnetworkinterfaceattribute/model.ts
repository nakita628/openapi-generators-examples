import { t, type UnwrapSchema } from 'elysia'

export const ActionResetnetworkinterfaceattributeModel = {
  GET_ResetNetworkInterfaceAttributeQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    NetworkInterfaceId: t.String(),
    SourceDestCheck: t.Optional(t.String()),
    Action: t.Literal('ResetNetworkInterfaceAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ResetNetworkInterfaceAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ResetNetworkInterfaceAttributeQuery: t.Object({
    Action: t.Literal('ResetNetworkInterfaceAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ResetNetworkInterfaceAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionResetnetworkinterfaceattributeModel = {
  [k in keyof typeof ActionResetnetworkinterfaceattributeModel]: UnwrapSchema<
    (typeof ActionResetnetworkinterfaceattributeModel)[k]
  >
}
