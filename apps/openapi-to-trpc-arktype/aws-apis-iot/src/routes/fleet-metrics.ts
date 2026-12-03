import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListFleetMetricsResponseSchema } from '../components'

const t = initTRPC.create()

export const fleetMetricsRouter = t.router({
  getFleetMetrics: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(ListFleetMetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
