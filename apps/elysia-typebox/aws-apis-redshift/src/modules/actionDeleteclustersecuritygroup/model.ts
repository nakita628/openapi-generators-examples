import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteclustersecuritygroupModel = {
  GET_DeleteClusterSecurityGroupQuery: t.Object({
    ClusterSecurityGroupName: t.String({ maxLength: 2147483647 }),
    Action: t.Literal('DeleteClusterSecurityGroup'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_DeleteClusterSecurityGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteClusterSecurityGroupQuery: t.Object({
    Action: t.Literal('DeleteClusterSecurityGroup'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_DeleteClusterSecurityGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteclustersecuritygroupModel = {
  [k in keyof typeof ActionDeleteclustersecuritygroupModel]: UnwrapSchema<
    (typeof ActionDeleteclustersecuritygroupModel)[k]
  >
}
