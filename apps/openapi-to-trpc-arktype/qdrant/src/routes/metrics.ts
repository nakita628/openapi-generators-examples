import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const metricsRouter = t.router({
  getMetrics: t.procedure
    .input(
      type({
        'anonymize?': 'boolean',
        'per_collection?': 'boolean',
        'timeout?': 'number.integer >= 1',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
