import { t, type UnwrapSchema } from 'elysia'

export const ActionAuthorizedbsecuritygroupingressModel = {
  GET_AuthorizeDBSecurityGroupIngressQuery: t.Object({
    DBSecurityGroupName: t.String(),
    CIDRIP: t.Optional(t.String()),
    EC2SecurityGroupName: t.Optional(t.String()),
    EC2SecurityGroupId: t.Optional(t.String()),
    EC2SecurityGroupOwnerId: t.Optional(t.String()),
    Action: t.Literal('AuthorizeDBSecurityGroupIngress'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_AuthorizeDBSecurityGroupIngressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AuthorizeDBSecurityGroupIngressQuery: t.Object({
    Action: t.Literal('AuthorizeDBSecurityGroupIngress'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_AuthorizeDBSecurityGroupIngressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAuthorizedbsecuritygroupingressModel = {
  [k in keyof typeof ActionAuthorizedbsecuritygroupingressModel]: UnwrapSchema<
    (typeof ActionAuthorizedbsecuritygroupingressModel)[k]
  >
}
