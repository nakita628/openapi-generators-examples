import { t, type UnwrapSchema } from 'elysia'
import { AnalyticsRuleSchema, AnalyticsRuleCreateSchema } from '../../components/schemas'

export const AnalyticsModel = {
  getAnalyticsEventsQuery: t.Object({
    user_id: t.String(),
    name: t.String(),
    n: t.Integer({ maximum: 9007199254740991 }),
  }),
  retrieveAnalyticsRulesQuery: t.Object({ rule_tag: t.Optional(t.String()) }),
  retrieveAnalyticsRulesResponse200: t.Array(AnalyticsRuleSchema),
  createAnalyticsRuleBody: t.Union([AnalyticsRuleCreateSchema, t.Array(AnalyticsRuleCreateSchema)]),
  createAnalyticsRuleResponse200: t.Union([
    AnalyticsRuleSchema,
    t.Array(t.Union([AnalyticsRuleSchema, t.Object({ error: t.Optional(t.String()) })])),
  ]),
  retrieveAnalyticsRuleParams: t.Object({ ruleName: t.String() }),
  upsertAnalyticsRuleParams: t.Object({ ruleName: t.String() }),
  deleteAnalyticsRuleParams: t.Object({ ruleName: t.String() }),
} as const

export type AnalyticsModel = {
  [k in keyof typeof AnalyticsModel]: UnwrapSchema<(typeof AnalyticsModel)[k]>
}
