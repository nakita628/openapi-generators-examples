import { t, type UnwrapSchema } from 'elysia'
import {
  TypesResultSchema,
  QueryRulesTypesQueryRuleSchema,
  QueryRulesTypesQueryRuleActionsSchema,
  QueryRulesTypesQueryRuleCriteriaSchema,
  QueryRulesTypesQueryRuleTypeSchema,
  QueryRulesListRulesetsQueryRulesetListItemSchema,
  QueryRulesTestQueryRulesetMatchedRuleSchema,
} from '../../components/schemas'

export const QueryRulesModel = {
  queryRulesGetRuleParams: t.Object({ ruleset_id: t.String(), rule_id: t.String() }),
  queryRulesPutRuleParams: t.Object({ ruleset_id: t.String(), rule_id: t.String() }),
  queryRulesPutRuleBody: t.Object({
    type: QueryRulesTypesQueryRuleTypeSchema,
    criteria: t.Union(
      [QueryRulesTypesQueryRuleCriteriaSchema, t.Array(QueryRulesTypesQueryRuleCriteriaSchema)],
      {
        description:
          'The criteria that must be met for the rule to be applied.\nIf multiple criteria are specified for a rule, all criteria must be met for the rule to be applied.',
      },
    ),
    actions: QueryRulesTypesQueryRuleActionsSchema,
    priority: t.Optional(t.Number()),
  }),
  queryRulesPutRuleResponse200: t.Object({ result: TypesResultSchema }),
  queryRulesDeleteRuleParams: t.Object({ ruleset_id: t.String(), rule_id: t.String() }),
  queryRulesGetRulesetParams: t.Object({ ruleset_id: t.String() }),
  queryRulesPutRulesetParams: t.Object({ ruleset_id: t.String() }),
  queryRulesPutRulesetBody: t.Object({
    rules: t.Union([QueryRulesTypesQueryRuleSchema, t.Array(QueryRulesTypesQueryRuleSchema)]),
  }),
  queryRulesPutRulesetResponse200: t.Object({ result: TypesResultSchema }),
  queryRulesDeleteRulesetParams: t.Object({ ruleset_id: t.String() }),
  queryRulesListRulesetsQuery: t.Object({
    from: t.Optional(t.Number({ default: 0 })),
    size: t.Optional(t.Number({ default: 100 })),
  }),
  queryRulesListRulesetsResponse200: t.Object({
    count: t.Number(),
    results: t.Array(QueryRulesListRulesetsQueryRulesetListItemSchema),
  }),
  queryRulesTestParams: t.Object({ ruleset_id: t.String() }),
  queryRulesTestBody: t.Object({
    match_criteria: t.Record(t.String(), t.Object({}), {
      description:
        'The match criteria to apply to rules in the given query ruleset.\nMatch criteria should match the keys defined in the `criteria.metadata` field of the rule.',
    }),
  }),
  queryRulesTestResponse200: t.Object({
    total_matched_rules: t.Number(),
    matched_rules: t.Array(QueryRulesTestQueryRulesetMatchedRuleSchema),
  }),
} as const

export type QueryRulesModel = {
  [k in keyof typeof QueryRulesModel]: UnwrapSchema<(typeof QueryRulesModel)[k]>
}
