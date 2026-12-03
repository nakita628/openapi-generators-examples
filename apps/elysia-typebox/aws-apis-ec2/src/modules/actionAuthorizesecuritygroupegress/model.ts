import { t, type UnwrapSchema } from 'elysia'
import { IpPermissionSchema, TagSpecificationSchema } from '../../components/schemas'

export const ActionAuthorizesecuritygroupegressModel = {
  GET_AuthorizeSecurityGroupEgressQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    GroupId: t.String(),
    IpPermissions: t.Optional(t.Array(t.Intersect([IpPermissionSchema, t.Unknown()]))),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    CidrIp: t.Optional(t.String()),
    FromPort: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    IpProtocol: t.Optional(t.String()),
    ToPort: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    SourceSecurityGroupName: t.Optional(t.String()),
    SourceSecurityGroupOwnerId: t.Optional(t.String()),
    Action: t.Literal('AuthorizeSecurityGroupEgress'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_AuthorizeSecurityGroupEgressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AuthorizeSecurityGroupEgressQuery: t.Object({
    Action: t.Literal('AuthorizeSecurityGroupEgress'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_AuthorizeSecurityGroupEgressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAuthorizesecuritygroupegressModel = {
  [k in keyof typeof ActionAuthorizesecuritygroupegressModel]: UnwrapSchema<
    (typeof ActionAuthorizesecuritygroupegressModel)[k]
  >
}
