import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ruleset_id: TypesIdSchema, rule_id: TypesIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_query_rules/:ruleset_id/_rule/:rule_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ruleset_id: TypesIdSchema, rule_id: TypesIdSchema }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: QueryRulesTypesQueryRuleTypeSchema.annotate({ description: 'The type of rule.' }),
          criteria: Schema.Union([
            QueryRulesTypesQueryRuleCriteriaSchema,
            Schema.Array(QueryRulesTypesQueryRuleCriteriaSchema),
          ]).annotate({
            description:
              'The criteria that must be met for the rule to be applied.\nIf multiple criteria are specified for a rule, all criteria must be met for the rule to be applied.',
          }),
          actions: QueryRulesTypesQueryRuleActionsSchema.annotate({
            description:
              'The actions to take when the rule is matched.\nThe format of this action depends on the rule type.',
          }),
          priority: Schema.optionalKey(Schema.Number),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_query_rules/:ruleset_id/_rule/:rule_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ruleset_id: TypesIdSchema, rule_id: TypesIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query_rules/:ruleset_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ruleset_id: TypesIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_query_rules/:ruleset_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ruleset_id: TypesIdSchema }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rules: Schema.Union([
            QueryRulesTypesQueryRuleSchema,
            Schema.Array(QueryRulesTypesQueryRuleSchema),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_query_rules/:ruleset_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ruleset_id: TypesIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query_rules',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          size: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_query_rules/:ruleset_id/_test',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ruleset_id: TypesIdSchema }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          match_criteria: Schema.Record(Schema.String, Schema.Struct({})).annotate({
            description:
              'The match criteria to apply to rules in the given query ruleset.\nMatch criteria should match the keys defined in the `criteria.metadata` field of the rule.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
