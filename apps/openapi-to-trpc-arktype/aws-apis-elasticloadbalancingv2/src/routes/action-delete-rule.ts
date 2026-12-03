import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteRuleRouter = t.router({
  getActionDeleteRule: t.procedure
    .input(type({ RuleArn: 'string', Action: "'DeleteRule'", Version: "'2015-12-01'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteRule: t.procedure
    .input(type({ Action: "'DeleteRule'", Version: "'2015-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
