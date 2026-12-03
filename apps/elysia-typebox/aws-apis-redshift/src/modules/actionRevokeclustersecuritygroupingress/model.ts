import { t, type UnwrapSchema } from 'elysia'

export const ActionRevokeclustersecuritygroupingressModel = {
  GET_RevokeClusterSecurityGroupIngressQuery: t.Object({
    ClusterSecurityGroupName: t.String({ maxLength: 2147483647 }),
    CIDRIP: t.Optional(t.String({ maxLength: 2147483647 })),
    EC2SecurityGroupName: t.Optional(t.String({ maxLength: 2147483647 })),
    EC2SecurityGroupOwnerId: t.Optional(t.String({ maxLength: 2147483647 })),
    Action: t.Literal('RevokeClusterSecurityGroupIngress'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_RevokeClusterSecurityGroupIngressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RevokeClusterSecurityGroupIngressQuery: t.Object({
    Action: t.Literal('RevokeClusterSecurityGroupIngress'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_RevokeClusterSecurityGroupIngressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRevokeclustersecuritygroupingressModel = {
  [k in keyof typeof ActionRevokeclustersecuritygroupingressModel]: UnwrapSchema<
    (typeof ActionRevokeclustersecuritygroupingressModel)[k]
  >
}
