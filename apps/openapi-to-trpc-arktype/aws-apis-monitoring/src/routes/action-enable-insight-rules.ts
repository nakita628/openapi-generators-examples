import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InsightRuleNameSchema } from '../components'

const t = initTRPC.create()

export const ActionEnableInsightRulesRouter = t.router({
  getActionEnableInsightRules: t.procedure
    .input(
      type({
        RuleNames: type(InsightRuleNameSchema).array(),
        Action: "'EnableInsightRules'",
        Version: "'2010-08-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableInsightRules: t.procedure
    .input(type({ Action: "'EnableInsightRules'", Version: "'2010-08-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
