import { t, type UnwrapSchema } from 'elysia'
import { IpPermissionSchema, SecurityGroupRuleDescriptionSchema } from '../../components/schemas'

export const ActionUpdatesecuritygroupruledescriptionsegressModel = {
  GET_UpdateSecurityGroupRuleDescriptionsEgressQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    GroupId: t.Optional(t.String()),
    GroupName: t.Optional(t.String()),
    IpPermissions: t.Optional(t.Array(t.Intersect([IpPermissionSchema, t.Unknown()]))),
    SecurityGroupRuleDescription: t.Optional(
      t.Array(t.Intersect([SecurityGroupRuleDescriptionSchema, t.Unknown()])),
    ),
    Action: t.Literal('UpdateSecurityGroupRuleDescriptionsEgress'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_UpdateSecurityGroupRuleDescriptionsEgressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UpdateSecurityGroupRuleDescriptionsEgressQuery: t.Object({
    Action: t.Literal('UpdateSecurityGroupRuleDescriptionsEgress'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_UpdateSecurityGroupRuleDescriptionsEgressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUpdatesecuritygroupruledescriptionsegressModel = {
  [k in keyof typeof ActionUpdatesecuritygroupruledescriptionsegressModel]: UnwrapSchema<
    (typeof ActionUpdatesecuritygroupruledescriptionsegressModel)[k]
  >
}
