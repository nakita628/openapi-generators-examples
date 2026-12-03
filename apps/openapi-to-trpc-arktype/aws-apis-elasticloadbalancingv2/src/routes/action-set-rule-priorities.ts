import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RulePriorityPairSchema } from '../components'

const t = initTRPC.create()

export const ActionSetRulePrioritiesRouter = t.router({
  getActionSetRulePriorities: t.procedure
    .input(
      type({
        RulePriorities: type(RulePriorityPairSchema).array(),
        Action: "'SetRulePriorities'",
        Version: "'2015-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetRulePriorities: t.procedure
    .input(type({ Action: "'SetRulePriorities'", Version: "'2015-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
