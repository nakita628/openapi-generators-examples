import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ManagedRuleSchema } from '../components'

const t = initTRPC.create()

export const ActionPutManagedInsightRulesRouter = t.router({
  getActionPutManagedInsightRules: t.procedure
    .input(
      type({
        ManagedRules: type(ManagedRuleSchema).array(),
        Action: "'PutManagedInsightRules'",
        Version: "'2010-08-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutManagedInsightRules: t.procedure
    .input(type({ Action: "'PutManagedInsightRules'", Version: "'2010-08-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
