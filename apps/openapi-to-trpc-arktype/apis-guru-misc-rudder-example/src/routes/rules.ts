import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  RuleCategorySchema,
  RuleNewSchema,
  RuleSchema,
  RuleTargetsSchema,
  RuleWithCategorySchema,
} from '../components'

const t = initTRPC.create()

export const rulesRouter = t.router({
  getRules: t.procedure
    .output(
      type({
        action: type("'listRules'").describe('The id of the action'),
        data: type({ rules: type(RuleSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRules: t.procedure
    .input(RuleNewSchema)
    .output(
      type({
        action: type("'createRule'").describe('The id of the action'),
        data: type({ rules: type(RuleSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRulesCategories: t.procedure
    .input(RuleCategorySchema)
    .output(
      type({
        action: type("'CreateRuleCategory'").describe('The id of the action'),
        data: type({ ruleCategories: type(RuleCategorySchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRulesCategoriesRuleCategoryId: t.procedure
    .input(type({ ruleCategoryId: type('string.uuid').describe('Rule category id') }))
    .output(
      type({
        action: type("'GetRuleCategoryDetails'").describe('The id of the action'),
        data: type({ rulesCategories: type(RuleCategorySchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRulesCategoriesRuleCategoryId: t.procedure
    .input(
      type({
        ruleCategoryId: type('string.uuid').describe('Rule category id'),
        'description?': type('string').describe('Rules category description'),
        name: type('string').describe('Name of the rule category'),
        parent: type('string.uuid').describe('The parent category of the rules'),
      }),
    )
    .output(
      type({
        action: type("'UpdateRuleCategory'").describe('The id of the action'),
        data: type({ ruleCategories: type(RuleCategorySchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRulesCategoriesRuleCategoryId: t.procedure
    .input(type({ ruleCategoryId: type('string.uuid').describe('Rule category id') }))
    .output(
      type({
        action: type("'DeleteRuleCategory'").describe('The id of the action'),
        data: type({ groupCategories: type(RuleCategorySchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRulesTree: t.procedure
    .output(
      type({
        action: type("'GetRuleTree'").describe('The id of the action'),
        data: type({ ruleCategories: type({}).describe('Rule tree') }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRulesRuleId: t.procedure
    .input(type({ ruleId: 'string.uuid' }))
    .output(
      type({
        action: type("'ruleDetails'").describe('The id of the action'),
        data: type({ rules: type(RuleSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRulesRuleId: t.procedure
    .input(
      type({
        ruleId: 'string.uuid',
        'category?': type('string.uuid').describe('The parent category id.'),
        'directives?': type(type('string').describe('Directive id'))
          .array()
          .describe('Directives linked to the rule'),
        'displayName?': type('string').describe('Rule name'),
        'enabled?': type('boolean').describe('Is the rule enabled'),
        'id?': type('string.uuid').describe('Rule id'),
        'longDescription?': type('string').describe('Rule documentation'),
        'shortDescription?': type('string').describe('One line rule description'),
        'system?': type('boolean').describe('If true it is an internal Rudder rule'),
        'tags?': type(
          type({ 'name?': type('string').describe('Value of the `name` key') }),
        ).array(),
        'targets?': RuleTargetsSchema,
      }),
    )
    .output(
      type({
        action: type("'updateRule'").describe('The id of the action'),
        data: type({ rules: type(RuleWithCategorySchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRulesRuleId: t.procedure
    .input(type({ ruleId: 'string.uuid' }))
    .output(
      type({
        action: type("'deleteRule'").describe('The id of the action'),
        data: type({ rules: type(RuleSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
