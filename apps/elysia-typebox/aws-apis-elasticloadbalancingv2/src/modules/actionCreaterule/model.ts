import { t, type UnwrapSchema } from 'elysia'
import { ActionSchema, RuleConditionSchema, TagSchema } from '../../components/schemas'

export const ActionCreateruleModel = {
  GET_CreateRuleQuery: t.Object({
    ListenerArn: t.String(),
    Conditions: t.Array(RuleConditionSchema),
    Priority: t.Integer({ minimum: 1, maximum: 50000 }),
    Actions: t.Array(ActionSchema),
    Tags: t.Optional(t.Array(TagSchema, { minItems: 1 })),
    Action: t.Literal('CreateRule'),
    Version: t.Literal('2015-12-01'),
  }),
  GET_CreateRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateRuleQuery: t.Object({
    Action: t.Literal('CreateRule'),
    Version: t.Literal('2015-12-01'),
  }),
  POST_CreateRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateruleModel = {
  [k in keyof typeof ActionCreateruleModel]: UnwrapSchema<(typeof ActionCreateruleModel)[k]>
}
