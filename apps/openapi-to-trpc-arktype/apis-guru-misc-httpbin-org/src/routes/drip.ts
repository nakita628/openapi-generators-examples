import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const dripRouter = t.router({
  getDrip: t.procedure
    .input(
      type({
        'duration?': 'number',
        'numbytes?': 'number.integer',
        'code?': 'number.integer',
        'delay?': 'number',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
