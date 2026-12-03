import { t, type UnwrapSchema } from 'elysia'
import { IpPermissionSchema } from '../../components/schemas'

export const ActionRevokesecuritygroupegressModel = {
  GET_RevokeSecurityGroupEgressQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    GroupId: t.String(),
    IpPermissions: t.Optional(t.Array(t.Intersect([IpPermissionSchema, t.Unknown()]))),
    SecurityGroupRuleId: t.Optional(t.Array(t.String())),
    CidrIp: t.Optional(t.String()),
    FromPort: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    IpProtocol: t.Optional(t.String()),
    ToPort: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    SourceSecurityGroupName: t.Optional(t.String()),
    SourceSecurityGroupOwnerId: t.Optional(t.String()),
    Action: t.Literal('RevokeSecurityGroupEgress'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_RevokeSecurityGroupEgressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RevokeSecurityGroupEgressQuery: t.Object({
    Action: t.Literal('RevokeSecurityGroupEgress'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_RevokeSecurityGroupEgressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRevokesecuritygroupegressModel = {
  [k in keyof typeof ActionRevokesecuritygroupegressModel]: UnwrapSchema<
    (typeof ActionRevokesecuritygroupegressModel)[k]
  >
}
