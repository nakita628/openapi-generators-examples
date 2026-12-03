import { t, type UnwrapSchema } from 'elysia'

export const ActionAuthorizeclustersecuritygroupingressModel = {
  GET_AuthorizeClusterSecurityGroupIngressQuery: t.Object({
    ClusterSecurityGroupName: t.String({ maxLength: 2147483647 }),
    CIDRIP: t.Optional(t.String({ maxLength: 2147483647 })),
    EC2SecurityGroupName: t.Optional(t.String({ maxLength: 2147483647 })),
    EC2SecurityGroupOwnerId: t.Optional(t.String({ maxLength: 2147483647 })),
    Action: t.Literal('AuthorizeClusterSecurityGroupIngress'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_AuthorizeClusterSecurityGroupIngressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AuthorizeClusterSecurityGroupIngressQuery: t.Object({
    Action: t.Literal('AuthorizeClusterSecurityGroupIngress'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_AuthorizeClusterSecurityGroupIngressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAuthorizeclustersecuritygroupingressModel = {
  [k in keyof typeof ActionAuthorizeclustersecuritygroupingressModel]: UnwrapSchema<
    (typeof ActionAuthorizeclustersecuritygroupingressModel)[k]
  >
}
