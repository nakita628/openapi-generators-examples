import { t, type UnwrapSchema } from 'elysia'

export const ActionCreatenetworkinterfacepermissionModel = {
  GET_CreateNetworkInterfacePermissionQuery: t.Object({
    NetworkInterfaceId: t.String(),
    AwsAccountId: t.Optional(t.String()),
    AwsService: t.Optional(t.String()),
    Permission: t.UnionEnum(['INSTANCE-ATTACH', 'EIP-ASSOCIATE'], { default: undefined }),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('CreateNetworkInterfacePermission'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateNetworkInterfacePermissionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateNetworkInterfacePermissionQuery: t.Object({
    Action: t.Literal('CreateNetworkInterfacePermission'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateNetworkInterfacePermissionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatenetworkinterfacepermissionModel = {
  [k in keyof typeof ActionCreatenetworkinterfacepermissionModel]: UnwrapSchema<
    (typeof ActionCreatenetworkinterfacepermissionModel)[k]
  >
}
