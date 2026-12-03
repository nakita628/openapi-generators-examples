import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RecommendedRuleSchema } from '../components'

const t = initTRPC.create()

export const recommendationsRouter = t.router({
  getRecommendationsEventOrchestrationsRules: t.procedure
    .input(
      type({
        'service_id?': 'string',
        'service_ids[]?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'team_ids[]?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'actions[]?': type("'suppress' | 'severity' | 'priority'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'limit?': 'number.integer >= 1 & number.integer <= 50',
        'cursor?': 'string',
      }),
    )
    .output(
      type({
        'recommended_rules?': type(RecommendedRuleSchema).array(),
        'next_cursor?': type('string | null').describe(
          'Cursor to retrieve the next page of results. Null if there are no more results.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecommendationsEventOrchestrationsServicesServiceIdRulesRecommendationIdDismiss: t.procedure
    .input(
      type({
        service_id: 'string',
        recommendation_id: 'string',
        decision: type({
          feedback: type("'positive' | 'negative'").describe(
            'Feedback on whether the recommendation was useful.\n- `positive`: The recommendation was relevant and useful.\n- `negative`: The recommendation was not relevant or not useful.\n',
          ),
        }),
      }),
    )
    .output(type({ 'status?': "'ok'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecommendationsEventOrchestrationsServicesServiceIdRulesRecommendationIdAccept: t.procedure
    .input(type({ service_id: 'string', recommendation_id: 'string' }))
    .output(type({ 'status?': "'ok'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRecommendationsEventOrchestrationsServicesServiceIdAcceptedRulesRuleId: t.procedure
    .input(type({ service_id: 'string', rule_id: 'string' }))
    .output(type({ 'status?': "'ok'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
