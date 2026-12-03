import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MetricsSummarySchema } from '../components'

const t = initTRPC.create()

export const metricsRouter = t.router({
  getMetrics: t.procedure
    .input(type({ 'format?': 'string' }))
    .output(MetricsSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
