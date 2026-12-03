import { t, type UnwrapSchema } from 'elysia'
import { RuleTriggerRequestSchema, RuleTriggerResponseSchema } from '../../components/schemas'

export const RuleTriggersModel = {
  triggerRuleParams: t.Object({ rule_trigger_gid: t.String() }),
  triggerRuleBody: t.Object({ data: t.Optional(RuleTriggerRequestSchema) }),
  triggerRuleResponse200: t.Object({ data: t.Optional(RuleTriggerResponseSchema) }),
} as const

export type RuleTriggersModel = {
  [k in keyof typeof RuleTriggersModel]: UnwrapSchema<(typeof RuleTriggersModel)[k]>
}
