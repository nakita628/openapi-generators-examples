import { t, type UnwrapSchema } from 'elysia'

export const ActionRevokecachesecuritygroupingressModel = {
  GET_RevokeCacheSecurityGroupIngressQuery: t.Object({
    CacheSecurityGroupName: t.String(),
    EC2SecurityGroupName: t.String(),
    EC2SecurityGroupOwnerId: t.String(),
    Action: t.Literal('RevokeCacheSecurityGroupIngress'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_RevokeCacheSecurityGroupIngressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RevokeCacheSecurityGroupIngressQuery: t.Object({
    Action: t.Literal('RevokeCacheSecurityGroupIngress'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_RevokeCacheSecurityGroupIngressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRevokecachesecuritygroupingressModel = {
  [k in keyof typeof ActionRevokecachesecuritygroupingressModel]: UnwrapSchema<
    (typeof ActionRevokecachesecuritygroupingressModel)[k]
  >
}
