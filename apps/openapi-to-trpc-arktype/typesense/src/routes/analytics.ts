import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AnalyticsEventCreateResponseSchema,
  AnalyticsEventSchema,
  AnalyticsEventsResponseSchema,
  AnalyticsRuleCreateSchema,
  AnalyticsRuleSchema,
  AnalyticsRuleTypeSchema,
  AnalyticsStatusSchema,
} from '../components'

const t = initTRPC.create()

export const analyticsRouter = t.router({
  getAnalyticsEvents: t.procedure
    .input(type({ user_id: 'string', name: 'string', n: 'number.integer' }))
    .output(AnalyticsEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsEvents: t.procedure
    .input(AnalyticsEventSchema)
    .output(AnalyticsEventCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsFlush: t.procedure.output(AnalyticsEventCreateResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAnalyticsStatus: t.procedure.output(AnalyticsStatusSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAnalyticsRules: t.procedure
    .input(type({ 'rule_tag?': 'string' }))
    .output(type(AnalyticsRuleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsRules: t.procedure
    .input(type(AnalyticsRuleCreateSchema).or(type(AnalyticsRuleCreateSchema).array()))
    .output(
      type(AnalyticsRuleSchema).or(
        type(type(AnalyticsRuleSchema).or(type({ 'error?': 'string' }))).array(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsRulesRuleName: t.procedure
    .input(type({ ruleName: 'string' }))
    .output(AnalyticsRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAnalyticsRulesRuleName: t.procedure
    .input(
      type({
        ruleName: 'string',
        'name?': 'string',
        'type?': AnalyticsRuleTypeSchema,
        'collection?': type('string').describe(
          "Required when creating the rule. Can't be changed on an existing rule.",
        ),
        'event_type?': type('string').describe(
          "Required when creating the rule. Can't be changed on an existing rule.",
        ),
        'rule_tag?': 'string',
        'params?': type({
          'destination_collection?': 'string',
          'limit?': 'number.integer',
          'capture_search_requests?': 'boolean',
          'meta_fields?': 'string[]',
          'expand_query?': 'boolean',
          'counter_field?': 'string',
          'weight?': 'number.integer',
        }),
      }),
    )
    .output(AnalyticsRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAnalyticsRulesRuleName: t.procedure
    .input(type({ ruleName: 'string' }))
    .output(AnalyticsRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
