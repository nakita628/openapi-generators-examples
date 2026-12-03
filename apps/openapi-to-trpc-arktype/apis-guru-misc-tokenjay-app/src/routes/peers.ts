import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const peersRouter = t.router({
  getPeersList: t.procedure
    .input(
      type({
        'unreachable?': 'boolean',
        'closedApi?': 'boolean',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
