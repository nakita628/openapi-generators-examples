import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  TypesIdSchema,
  QueryRulesTypesQueryRuleSchema,
  QueryRulesTypesQueryRuleTypeSchema,
  QueryRulesTypesQueryRuleCriteriaSchema,
  QueryRulesTypesQueryRuleActionsSchema,
} from '../components'

export const queryRulesHandler = new Hono()
  .get(
    '/_query_rules/:ruleset_id/_rule/:rule_id',
    sValidator('param', type({ ruleset_id: TypesIdSchema, rule_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_query_rules/:ruleset_id/_rule/:rule_id',
    sValidator('param', type({ ruleset_id: TypesIdSchema, rule_id: TypesIdSchema })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_query_rules/:ruleset_id/_rule/:rule_id',
    sValidator('param', type({ ruleset_id: TypesIdSchema, rule_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query_rules/:ruleset_id',
    sValidator('param', type({ ruleset_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_query_rules/:ruleset_id',
    sValidator('param', type({ ruleset_id: TypesIdSchema })),
    sValidator(
      'json',
      type({
        rules: type(QueryRulesTypesQueryRuleSchema).or(
          type(QueryRulesTypesQueryRuleSchema).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_query_rules/:ruleset_id',
    sValidator('param', type({ ruleset_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query_rules',
    sValidator(
      'query',
      type({
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_query_rules/:ruleset_id/_test',
    sValidator('param', type({ ruleset_id: TypesIdSchema })),
    sValidator(
      'json',
      type({
        match_criteria: type({ '[string]': type({}) }).describe(
          'The match criteria to apply to rules in the given query ruleset.\nMatch criteria should match the keys defined in the `criteria.metadata` field of the rule.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
