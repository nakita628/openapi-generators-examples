import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteListenerRouter = t.router({
  getActionDeleteListener: t.procedure
    .input(type({ ListenerArn: 'string', Action: "'DeleteListener'", Version: "'2015-12-01'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteListener: t.procedure
    .input(type({ Action: "'DeleteListener'", Version: "'2015-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
