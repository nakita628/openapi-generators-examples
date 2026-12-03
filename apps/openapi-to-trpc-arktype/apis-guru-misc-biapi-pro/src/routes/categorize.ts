import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const categorizeRouter = t.router({
  postCategorize: t.procedure
    .output(type({ failed: 'unknown', total: 'unknown', transactions: 'unknown' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
