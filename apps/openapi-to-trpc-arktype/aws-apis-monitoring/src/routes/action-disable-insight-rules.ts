import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InsightRuleNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDisableInsightRulesRouter = t.router({
  getActionDisableInsightRules: t.procedure
    .input(
      type({
        RuleNames: type(InsightRuleNameSchema).array(),
        Action: "'DisableInsightRules'",
        Version: "'2010-08-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableInsightRules: t.procedure
    .input(type({ Action: "'DisableInsightRules'", Version: "'2010-08-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
