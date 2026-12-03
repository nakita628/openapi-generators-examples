import { t, type UnwrapSchema } from 'elysia'
import { IpPermissionSchema } from '../../components/schemas'

export const ActionRevokesecuritygroupingressModel = {
  GET_RevokeSecurityGroupIngressQuery: t.Object({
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
    SecurityGroupRuleId: t.Optional(t.Array(t.String())),
    Action: t.Literal('RevokeSecurityGroupIngress'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_RevokeSecurityGroupIngressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RevokeSecurityGroupIngressQuery: t.Object({
    Action: t.Literal('RevokeSecurityGroupIngress'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_RevokeSecurityGroupIngressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRevokesecuritygroupingressModel = {
  [k in keyof typeof ActionRevokesecuritygroupingressModel]: UnwrapSchema<
    (typeof ActionRevokesecuritygroupingressModel)[k]
  >
}
