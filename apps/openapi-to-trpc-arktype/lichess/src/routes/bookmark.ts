import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const bookmarkRouter = t.router({
  postBookmarkGameId: t.procedure
    .input(type({ gameId: 'string', 'v?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
