import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const getEventsRouter = t.router({
  getGetEvents: t.procedure
    .input(
      type({
        'is_filtered?': 'boolean',
        'page_size?': 'number.integer',
        'page?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
