import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const hiddenBasicAuthRouter = t.router({
  getHiddenBasicAuthUserPasswd: t.procedure
    .input(type({ user: 'string', passwd: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
