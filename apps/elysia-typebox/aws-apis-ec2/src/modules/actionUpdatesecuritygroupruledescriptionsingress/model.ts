import { t, type UnwrapSchema } from 'elysia'
import { IpPermissionSchema, SecurityGroupRuleDescriptionSchema } from '../../components/schemas'

export const ActionUpdatesecuritygroupruledescriptionsingressModel = {
  GET_UpdateSecurityGroupRuleDescriptionsIngressQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    GroupId: t.Optional(t.String()),
    GroupName: t.Optional(t.String()),
    IpPermissions: t.Optional(t.Array(t.Intersect([IpPermissionSchema, t.Unknown()]))),
    SecurityGroupRuleDescription: t.Optional(
      t.Array(t.Intersect([SecurityGroupRuleDescriptionSchema, t.Unknown()])),
    ),
    Action: t.Literal('UpdateSecurityGroupRuleDescriptionsIngress'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_UpdateSecurityGroupRuleDescriptionsIngressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UpdateSecurityGroupRuleDescriptionsIngressQuery: t.Object({
    Action: t.Literal('UpdateSecurityGroupRuleDescriptionsIngress'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_UpdateSecurityGroupRuleDescriptionsIngressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUpdatesecuritygroupruledescriptionsingressModel = {
  [k in keyof typeof ActionUpdatesecuritygroupruledescriptionsingressModel]: UnwrapSchema<
    (typeof ActionUpdatesecuritygroupruledescriptionsingressModel)[k]
  >
}
