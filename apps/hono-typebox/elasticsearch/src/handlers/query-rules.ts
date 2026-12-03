import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('param', Type.Object({ ruleset_id: TypesIdSchema, rule_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_query_rules/:ruleset_id/_rule/:rule_id',
    tbValidator('param', Type.Object({ ruleset_id: TypesIdSchema, rule_id: TypesIdSchema })),
    tbValidator(
      'json',
      Type.Object({
        type: QueryRulesTypesQueryRuleTypeSchema,
        criteria: Type.Union(
          [
            QueryRulesTypesQueryRuleCriteriaSchema,
            Type.Array(QueryRulesTypesQueryRuleCriteriaSchema),
          ],
          {
            description:
              'The criteria that must be met for the rule to be applied.\nIf multiple criteria are specified for a rule, all criteria must be met for the rule to be applied.',
          },
        ),
        actions: QueryRulesTypesQueryRuleActionsSchema,
        priority: Type.Optional(Type.Number()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_query_rules/:ruleset_id/_rule/:rule_id',
    tbValidator('param', Type.Object({ ruleset_id: TypesIdSchema, rule_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query_rules/:ruleset_id',
    tbValidator('param', Type.Object({ ruleset_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_query_rules/:ruleset_id',
    tbValidator('param', Type.Object({ ruleset_id: TypesIdSchema })),
    tbValidator(
      'json',
      Type.Object({
        rules: Type.Union([
          QueryRulesTypesQueryRuleSchema,
          Type.Array(QueryRulesTypesQueryRuleSchema),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_query_rules/:ruleset_id',
    tbValidator('param', Type.Object({ ruleset_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query_rules',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '100',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_query_rules/:ruleset_id/_test',
    tbValidator('param', Type.Object({ ruleset_id: TypesIdSchema })),
    tbValidator(
      'json',
      Type.Object({
        match_criteria: Type.Record(Type.String(), Type.Object({}), {
          description:
            'The match criteria to apply to rules in the given query ruleset.\nMatch criteria should match the keys defined in the `criteria.metadata` field of the rule.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
