import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BusinessRulesetRuleSchema, BusinessRulesetSchema } from '../components'

const t = initTRPC.create()

export const businessRulesetsRouter = t.router({
  getBusinessRulesetsBusinessRulesetId: t.procedure
    .input(type({ 'business-ruleset-id': 'string' }))
    .output(
      type({
        business_ruleset: BusinessRulesetSchema.describe(
          'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesetsBusinessRulesetId: t.procedure
    .input(type({ 'business-ruleset-id': 'string' }))
    .output(
      type({
        business_ruleset: BusinessRulesetSchema.describe(
          'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesetsBusinessRulesetIdRemoveRules: t.procedure
    .input(type({ 'business-ruleset-id': 'string' }))
    .output(
      type({
        business_ruleset: BusinessRulesetSchema.describe(
          'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesetsBusinessRulesetIdDelete: t.procedure
    .input(type({ 'business-ruleset-id': 'string' }))
    .output(
      type({
        business_ruleset: BusinessRulesetSchema.describe(
          'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesetsBusinessRulesetIdDeactivate: t.procedure
    .input(type({ 'business-ruleset-id': 'string' }))
    .output(
      type({
        business_ruleset: BusinessRulesetSchema.describe(
          'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessRulesetsBusinessRulesetIdRules: t.procedure
    .input(
      type({
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
        'active?': type({ 'is?': "'true' | 'false'" }),
        'business-ruleset-id': 'string',
      }),
    )
    .output(
      type({
        business_ruleset_rule: BusinessRulesetRuleSchema.describe(
          "The membership of one rule in the ruleset. It carries `rule_id`, the identifier of the [business rule](/docs/api/business_rules), and `priority`, the number that fixes the position of that rule in the ruleset's evaluation order. Priorities are unique within a ruleset.\n\nThe definition of the rule is not included. Use `rule_id` with [Retrieve a business rule](/docs/api/business_rules/retrieve-a-business-rule) to read its expression and actions.\n",
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessRulesets: t.procedure
    .input(
      type({
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
        'active?': type({ 'is?': "'true' | 'false'" }),
      }),
    )
    .output(
      type({
        list: type(
          type({
            business_ruleset: BusinessRulesetSchema.describe(
              'Resource object representing business_ruleset',
            ),
          }),
        ).array(),
        'next_offset?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesets: t.procedure
    .output(
      type({
        business_ruleset: BusinessRulesetSchema.describe(
          'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesetsBusinessRulesetIdActivate: t.procedure
    .input(type({ 'business-ruleset-id': 'string' }))
    .output(
      type({
        business_ruleset: BusinessRulesetSchema.describe(
          'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesetsBusinessRulesetIdAddRules: t.procedure
    .input(type({ 'business-ruleset-id': 'string' }))
    .output(
      type({
        business_ruleset: BusinessRulesetSchema.describe(
          'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
