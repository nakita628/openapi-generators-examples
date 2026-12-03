import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const logoutRouter = t.router({
  postLogout: t.procedure
    .input(type({ 'scope?': "'global' | 'local' | 'others'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
