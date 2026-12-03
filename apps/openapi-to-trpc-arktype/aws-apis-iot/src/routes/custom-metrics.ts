import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListCustomMetricsResponseSchema } from '../components'

const t = initTRPC.create()

export const customMetricsRouter = t.router({
  getCustomMetrics: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(ListCustomMetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
