import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletenetworkinterfacepermissionModel = {
  GET_DeleteNetworkInterfacePermissionQuery: t.Object({
    NetworkInterfacePermissionId: t.String(),
    Force: t.Optional(t.Boolean()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteNetworkInterfacePermission'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteNetworkInterfacePermissionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteNetworkInterfacePermissionQuery: t.Object({
    Action: t.Literal('DeleteNetworkInterfacePermission'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteNetworkInterfacePermissionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletenetworkinterfacepermissionModel = {
  [k in keyof typeof ActionDeletenetworkinterfacepermissionModel]: UnwrapSchema<
    (typeof ActionDeletenetworkinterfacepermissionModel)[k]
  >
}
