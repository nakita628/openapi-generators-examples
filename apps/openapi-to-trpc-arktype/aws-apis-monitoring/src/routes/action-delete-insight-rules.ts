import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InsightRuleNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteInsightRulesRouter = t.router({
  getActionDeleteInsightRules: t.procedure
    .input(
      type({
        RuleNames: type(InsightRuleNameSchema).array(),
        Action: "'DeleteInsightRules'",
        Version: "'2010-08-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteInsightRules: t.procedure
    .input(type({ Action: "'DeleteInsightRules'", Version: "'2010-08-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
