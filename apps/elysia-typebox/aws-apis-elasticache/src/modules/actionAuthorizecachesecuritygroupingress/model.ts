import { t, type UnwrapSchema } from 'elysia'

export const ActionAuthorizecachesecuritygroupingressModel = {
  GET_AuthorizeCacheSecurityGroupIngressQuery: t.Object({
    CacheSecurityGroupName: t.String(),
    EC2SecurityGroupName: t.String(),
    EC2SecurityGroupOwnerId: t.String(),
    Action: t.Literal('AuthorizeCacheSecurityGroupIngress'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_AuthorizeCacheSecurityGroupIngressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AuthorizeCacheSecurityGroupIngressQuery: t.Object({
    Action: t.Literal('AuthorizeCacheSecurityGroupIngress'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_AuthorizeCacheSecurityGroupIngressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAuthorizecachesecuritygroupingressModel = {
  [k in keyof typeof ActionAuthorizecachesecuritygroupingressModel]: UnwrapSchema<
    (typeof ActionAuthorizecachesecuritygroupingressModel)[k]
  >
}
