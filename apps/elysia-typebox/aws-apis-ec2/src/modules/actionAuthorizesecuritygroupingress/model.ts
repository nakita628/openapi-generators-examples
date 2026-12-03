import { t, type UnwrapSchema } from 'elysia'
import { IpPermissionSchema, TagSpecificationSchema } from '../../components/schemas'

export const ActionAuthorizesecuritygroupingressModel = {
  GET_AuthorizeSecurityGroupIngressQuery: t.Object({
    CidrIp: t.Optional(t.String()),
    FromPort: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    GroupId: t.Optional(t.String()),
    GroupName: t.Optional(t.String()),
    IpPermissions: t.Optional(t.Array(t.Intersect([IpPermissionSchema, t.Unknown()]))),
    IpProtocol: t.Optional(t.String()),
    SourceSecurityGroupName: t.Optional(t.String()),
    SourceSecurityGroupOwnerId: t.Optional(t.String()),
    ToPort: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    DryRun: t.Optional(t.Boolean()),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    Action: t.Literal('AuthorizeSecurityGroupIngress'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_AuthorizeSecurityGroupIngressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AuthorizeSecurityGroupIngressQuery: t.Object({
    Action: t.Literal('AuthorizeSecurityGroupIngress'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_AuthorizeSecurityGroupIngressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAuthorizesecuritygroupingressModel = {
  [k in keyof typeof ActionAuthorizesecuritygroupingressModel]: UnwrapSchema<
    (typeof ActionAuthorizesecuritygroupingressModel)[k]
  >
}
