import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribenetworkinterfacepermissionsModel = {
  GET_DescribeNetworkInterfacePermissionsQuery: t.Object({
    NetworkInterfacePermissionId: t.Optional(t.Array(t.String())),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    NextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.Integer({ minimum: 5, maximum: 255 })),
    Action: t.Literal('DescribeNetworkInterfacePermissions'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeNetworkInterfacePermissionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeNetworkInterfacePermissionsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeNetworkInterfacePermissions'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeNetworkInterfacePermissionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribenetworkinterfacepermissionsModel = {
  [k in keyof typeof ActionDescribenetworkinterfacepermissionsModel]: UnwrapSchema<
    (typeof ActionDescribenetworkinterfacepermissionsModel)[k]
  >
}
