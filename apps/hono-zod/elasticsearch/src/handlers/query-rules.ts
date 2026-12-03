import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ ruleset_id: TypesIdSchema, rule_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_query_rules/:ruleset_id/_rule/:rule_id',
    sValidator('param', z.object({ ruleset_id: TypesIdSchema, rule_id: TypesIdSchema })),
    sValidator(
      'json',
      z.object({
        type: QueryRulesTypesQueryRuleTypeSchema.meta({ description: 'The type of rule.' }),
        criteria: z
          .xor([
            QueryRulesTypesQueryRuleCriteriaSchema,
            z.array(QueryRulesTypesQueryRuleCriteriaSchema),
          ])
          .meta({
            description:
              'The criteria that must be met for the rule to be applied.\nIf multiple criteria are specified for a rule, all criteria must be met for the rule to be applied.',
          }),
        actions: QueryRulesTypesQueryRuleActionsSchema.meta({
          description:
            'The actions to take when the rule is matched.\nThe format of this action depends on the rule type.',
        }),
        priority: z.number().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_query_rules/:ruleset_id/_rule/:rule_id',
    sValidator('param', z.object({ ruleset_id: TypesIdSchema, rule_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query_rules/:ruleset_id',
    sValidator('param', z.object({ ruleset_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_query_rules/:ruleset_id',
    sValidator('param', z.object({ ruleset_id: TypesIdSchema })),
    sValidator(
      'json',
      z.object({
        rules: z.xor([QueryRulesTypesQueryRuleSchema, z.array(QueryRulesTypesQueryRuleSchema)]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_query_rules/:ruleset_id',
    sValidator('param', z.object({ ruleset_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query_rules',
    sValidator(
      'query',
      z.object({
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_query_rules/:ruleset_id/_test',
    sValidator('param', z.object({ ruleset_id: TypesIdSchema })),
    sValidator(
      'json',
      z.object({
        match_criteria: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'The match criteria to apply to rules in the given query ruleset.\nMatch criteria should match the keys defined in the `criteria.metadata` field of the rule.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
