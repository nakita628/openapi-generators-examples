import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const topfeedsRouter = t.router({
  getTopfeedsTagMode: t.procedure
    .input(
      type({
        tag: 'string',
        mode: 'string',
        'after?': 'number.integer',
        'count?': 'number.integer',
      }),
    )
    .output(type({ 'topfeeds?': 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
