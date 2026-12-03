import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ ruleset_id: TypesIdSchema, rule_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_query_rules/:ruleset_id/_rule/:rule_id',
    sValidator('param', v.object({ ruleset_id: TypesIdSchema, rule_id: TypesIdSchema })),
    sValidator(
      'json',
      v.object({
        type: v.pipe(QueryRulesTypesQueryRuleTypeSchema, v.description('The type of rule.')),
        criteria: v.pipe(
          v.union([
            QueryRulesTypesQueryRuleCriteriaSchema,
            v.array(QueryRulesTypesQueryRuleCriteriaSchema),
          ]),
          v.description(
            'The criteria that must be met for the rule to be applied.\nIf multiple criteria are specified for a rule, all criteria must be met for the rule to be applied.',
          ),
        ),
        actions: v.pipe(
          QueryRulesTypesQueryRuleActionsSchema,
          v.description(
            'The actions to take when the rule is matched.\nThe format of this action depends on the rule type.',
          ),
        ),
        priority: v.optional(v.number()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_query_rules/:ruleset_id/_rule/:rule_id',
    sValidator('param', v.object({ ruleset_id: TypesIdSchema, rule_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query_rules/:ruleset_id',
    sValidator('param', v.object({ ruleset_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_query_rules/:ruleset_id',
    sValidator('param', v.object({ ruleset_id: TypesIdSchema })),
    sValidator(
      'json',
      v.object({
        rules: v.union([QueryRulesTypesQueryRuleSchema, v.array(QueryRulesTypesQueryRuleSchema)]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_query_rules/:ruleset_id',
    sValidator('param', v.object({ ruleset_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query_rules',
    sValidator(
      'query',
      v.object({
        from: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_query_rules/:ruleset_id/_test',
    sValidator('param', v.object({ ruleset_id: TypesIdSchema })),
    sValidator(
      'json',
      v.object({
        match_criteria: v.pipe(
          v.record(v.string(), v.object({})),
          v.description(
            'The match criteria to apply to rules in the given query ruleset.\nMatch criteria should match the keys defined in the `criteria.metadata` field of the rule.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
