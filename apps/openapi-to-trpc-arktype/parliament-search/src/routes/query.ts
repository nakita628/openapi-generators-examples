import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const queryRouter = t.router({
  getQuery: t.procedure
    .input(
      type({
        q: 'string',
        'start?': 'number',
        'count?': 'number',
        'subdomains?': 'string',
        'inUrlPrefixes?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
