import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  QueryRulesListRulesetsQueryRulesetListItemSchema,
  QueryRulesTestQueryRulesetMatchedRuleSchema,
  QueryRulesTypesQueryRuleActionsSchema,
  QueryRulesTypesQueryRuleCriteriaSchema,
  QueryRulesTypesQueryRuleSchema,
  QueryRulesTypesQueryRuleTypeSchema,
  QueryRulesTypesQueryRulesetSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesIdSchema,
  TypesResultSchema,
} from '../components'

const t = initTRPC.create()

export const queryRulesRouter = t.router({
  getQueryRulesRulesetIdRuleRuleId: t.procedure
    .input(type({ ruleset_id: TypesIdSchema, rule_id: TypesIdSchema }))
    .output(QueryRulesTypesQueryRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQueryRulesRulesetIdRuleRuleId: t.procedure
    .input(
      type({
        ruleset_id: TypesIdSchema,
        rule_id: TypesIdSchema,
        type: QueryRulesTypesQueryRuleTypeSchema.describe('The type of rule.'),
        criteria: type(QueryRulesTypesQueryRuleCriteriaSchema)
          .or(type(QueryRulesTypesQueryRuleCriteriaSchema).array())
          .describe(
            'The criteria that must be met for the rule to be applied.\nIf multiple criteria are specified for a rule, all criteria must be met for the rule to be applied.',
          ),
        actions: QueryRulesTypesQueryRuleActionsSchema.describe(
          'The actions to take when the rule is matched.\nThe format of this action depends on the rule type.',
        ),
        'priority?': 'number',
      }),
    )
    .output(type({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueryRulesRulesetIdRuleRuleId: t.procedure
    .input(type({ ruleset_id: TypesIdSchema, rule_id: TypesIdSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryRulesRulesetId: t.procedure
    .input(type({ ruleset_id: TypesIdSchema }))
    .output(QueryRulesTypesQueryRulesetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQueryRulesRulesetId: t.procedure
    .input(
      type({
        ruleset_id: TypesIdSchema,
        rules: type(QueryRulesTypesQueryRuleSchema).or(
          type(QueryRulesTypesQueryRuleSchema).array(),
        ),
      }),
    )
    .output(type({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueryRulesRulesetId: t.procedure
    .input(type({ ruleset_id: TypesIdSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryRules: t.procedure
    .input(type({ 'from?': 'number', 'size?': 'number' }))
    .output(
      type({
        count: 'number',
        results: type(QueryRulesListRulesetsQueryRulesetListItemSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueryRulesRulesetIdTest: t.procedure
    .input(
      type({
        ruleset_id: TypesIdSchema,
        match_criteria: type({ '[string]': type({}) }).describe(
          'The match criteria to apply to rules in the given query ruleset.\nMatch criteria should match the keys defined in the `criteria.metadata` field of the rule.',
        ),
      }),
    )
    .output(
      type({
        total_matched_rules: 'number',
        matched_rules: type(QueryRulesTestQueryRulesetMatchedRuleSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
