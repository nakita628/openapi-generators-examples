import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const publicRouter = t.router({
  getPublicHistory: t.procedure
    .input(type({ 'q?': 'string', 'from?': 'string', 'to?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
