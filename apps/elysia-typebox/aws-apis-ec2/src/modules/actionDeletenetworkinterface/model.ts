import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletenetworkinterfaceModel = {
  GET_DeleteNetworkInterfaceQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    NetworkInterfaceId: t.String(),
    Action: t.Literal('DeleteNetworkInterface'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteNetworkInterfaceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteNetworkInterfaceQuery: t.Object({
    Action: t.Literal('DeleteNetworkInterface'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteNetworkInterfaceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletenetworkinterfaceModel = {
  [k in keyof typeof ActionDeletenetworkinterfaceModel]: UnwrapSchema<
    (typeof ActionDeletenetworkinterfaceModel)[k]
  >
}
