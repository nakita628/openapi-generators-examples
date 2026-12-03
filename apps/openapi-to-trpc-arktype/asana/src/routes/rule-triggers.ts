import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RuleTriggerRequestSchema, RuleTriggerResponseSchema } from '../components'

const t = initTRPC.create()

export const ruleTriggersRouter = t.router({
  postRuleTriggersRuleTriggerGidRun: t.procedure
    .input(type({ rule_trigger_gid: 'string', 'data?': RuleTriggerRequestSchema }))
    .output(type({ 'data?': RuleTriggerResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
