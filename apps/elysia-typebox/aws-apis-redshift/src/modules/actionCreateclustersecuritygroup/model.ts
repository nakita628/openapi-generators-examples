import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionCreateclustersecuritygroupModel = {
  GET_CreateClusterSecurityGroupQuery: t.Object({
    ClusterSecurityGroupName: t.String({ maxLength: 2147483647 }),
    Description: t.String({ maxLength: 2147483647 }),
    Tags: t.Optional(t.Array(t.Intersect([TagSchema, t.Unknown()]))),
    Action: t.Literal('CreateClusterSecurityGroup'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_CreateClusterSecurityGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateClusterSecurityGroupQuery: t.Object({
    Action: t.Literal('CreateClusterSecurityGroup'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_CreateClusterSecurityGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateclustersecuritygroupModel = {
  [k in keyof typeof ActionCreateclustersecuritygroupModel]: UnwrapSchema<
    (typeof ActionCreateclustersecuritygroupModel)[k]
  >
}
