import { t, type UnwrapSchema } from 'elysia'
import { SecurityGroupRuleUpdateSchema } from '../../components/schemas'

export const ActionModifysecuritygrouprulesModel = {
  GET_ModifySecurityGroupRulesQuery: t.Object({
    GroupId: t.String(),
    SecurityGroupRule: t.Array(t.Intersect([SecurityGroupRuleUpdateSchema, t.Unknown()])),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('ModifySecurityGroupRules'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifySecurityGroupRulesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifySecurityGroupRulesQuery: t.Object({
    Action: t.Literal('ModifySecurityGroupRules'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifySecurityGroupRulesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifysecuritygrouprulesModel = {
  [k in keyof typeof ActionModifysecuritygrouprulesModel]: UnwrapSchema<
    (typeof ActionModifysecuritygrouprulesModel)[k]
  >
}
