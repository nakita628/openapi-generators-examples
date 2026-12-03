import { t, type UnwrapSchema } from 'elysia'
import { ActionSchema, RuleConditionSchema } from '../../components/schemas'

export const ActionModifyruleModel = {
  GET_ModifyRuleQuery: t.Object({
    RuleArn: t.String(),
    Conditions: t.Optional(t.Array(RuleConditionSchema)),
    Actions: t.Optional(t.Array(ActionSchema)),
    Action: t.Literal('ModifyRule'),
    Version: t.Literal('2015-12-01'),
  }),
  GET_ModifyRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyRuleQuery: t.Object({
    Action: t.Literal('ModifyRule'),
    Version: t.Literal('2015-12-01'),
  }),
  POST_ModifyRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyruleModel = {
  [k in keyof typeof ActionModifyruleModel]: UnwrapSchema<(typeof ActionModifyruleModel)[k]>
}
