import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ApplyRuleSchema, BusinessRuleSchema } from '../components'

const t = initTRPC.create()

export const businessRulesRouter = t.router({
  postBusinessRulesApplyRules: t.procedure
    .output(
      type({
        apply_rule: ApplyRuleSchema.describe(
          "The outcome of the evaluation. It echoes back the `context` you passed and carries one entry in `rules[]` for each rule that was evaluated.\n\nEach entry in `rules[]` holds the following.\n\n* `id` and `version`: the rule that was evaluated, and the released version that was used.\n* `name` and `description`: carried over from the rule.\n* `evaluation_result`: `true` when the rule expression matched the context, and `false` when it did not.\n* `actions`: the actions produced when `evaluation_result` is `true`, each carrying its `type`, the `action_template_id` of the template it was built from, and that template's parameters in `input`. It is absent for a rule that did not match. See [Actions](/docs/api/business_rules#actions) for what each template returns.\n* `error_message`: the reason a rule could not be evaluated, such as an operator used on a field of another type. It is returned when `skip_failed_rules` is `true`.\n\nWhen you pass `ruleset_id`, which of the evaluated rules appear in `rules[]` depends on the `execute_mode` of the [ruleset](/docs/api/business_rulesets). See [Evaluation results](/docs/api/business_rules#evaluation-results) for an annotated response, and [Context](/docs/api/business_rules#context) for the fields the echoed context can carry.\n",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesBusinessRuleIdDeleteDraft: t.procedure
    .input(type({ 'business-rule-id': 'string' }))
    .output(
      type({
        business_rule: BusinessRuleSchema.describe(
          'The newly created business rule, with its first version released so `latest_version` is `1`, and with `active` set to `false`.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesBusinessRuleIdRelease: t.procedure
    .input(type({ 'business-rule-id': 'string' }))
    .output(
      type({
        business_rule: BusinessRuleSchema.describe(
          'The newly created business rule, with its first version released so `latest_version` is `1`, and with `active` set to `false`.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesBusinessRuleIdActivate: t.procedure
    .input(type({ 'business-rule-id': 'string' }))
    .output(
      type({
        business_rule: BusinessRuleSchema.describe(
          'The newly created business rule, with its first version released so `latest_version` is `1`, and with `active` set to `false`.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessRulesBusinessRuleIdDraft: t.procedure
    .input(type({ 'business-rule-id': 'string' }))
    .output(
      type({
        business_rule: BusinessRuleSchema.describe(
          'The newly created business rule, with its first version released so `latest_version` is `1`, and with `active` set to `false`.\n',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesBusinessRuleIdDraft: t.procedure
    .input(type({ 'business-rule-id': 'string' }))
    .output(
      type({
        business_rule: BusinessRuleSchema.describe(
          'The newly created business rule, with its first version released so `latest_version` is `1`, and with `active` set to `false`.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesBusinessRuleIdDelete: t.procedure
    .input(type({ 'business-rule-id': 'string' }))
    .output(
      type({
        business_rule: BusinessRuleSchema.describe(
          'The newly created business rule, with its first version released so `latest_version` is `1`, and with `active` set to `false`.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesBusinessRuleIdDeactivate: t.procedure
    .input(type({ 'business-rule-id': 'string' }))
    .output(
      type({
        business_rule: BusinessRuleSchema.describe(
          'The newly created business rule, with its first version released so `latest_version` is `1`, and with `active` set to `false`.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessRulesBusinessRuleId: t.procedure
    .input(type({ 'business-rule-id': 'string' }))
    .output(
      type({
        business_rule: BusinessRuleSchema.describe(
          'The newly created business rule, with its first version released so `latest_version` is `1`, and with `active` set to `false`.\n',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessRules: t.procedure
    .input(
      type({
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
        'draft?': type({ 'is?': "'true' | 'false'" }),
        'active?': type({ 'is?': "'true' | 'false'" }),
      }),
    )
    .output(
      type({
        list: type(
          type({
            business_rule: BusinessRuleSchema.describe(
              'Resource object representing business_rule',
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
  postBusinessRules: t.procedure
    .output(
      type({
        business_rule: BusinessRuleSchema.describe(
          'The newly created business rule, with its first version released so `latest_version` is `1`, and with `active` set to `false`.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
