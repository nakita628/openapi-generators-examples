import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const applicationRouter = t.router({
  getApplicationAppIdEnvironment: t.procedure
    .input(type({ appId: 'string', 'token?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApplicationAppIdEnvironment: t.procedure
    .input(type({ appId: 'string', 'token?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
