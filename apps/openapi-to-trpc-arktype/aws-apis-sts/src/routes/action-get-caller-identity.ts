import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetCallerIdentityRouter = t.router({
  getActionGetCallerIdentity: t.procedure
    .input(type({ Action: "'GetCallerIdentity'", Version: "'2011-06-15'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetCallerIdentity: t.procedure
    .input(type({ Action: "'GetCallerIdentity'", Version: "'2011-06-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
