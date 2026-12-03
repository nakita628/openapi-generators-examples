import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const pairRouter = t.router({
  getPairSimJaccardId1Id2: t.procedure
    .input(type({ id2: 'string', id1: 'string', 'object_category?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
