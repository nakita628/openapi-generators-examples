import { initTRPC, TRPCError } from '@trpc/server'
import { MetricsEndpointsSchema, MetricsSchema } from '../components'

const t = initTRPC.create()

export const metricsRouter = t.router({
  getMetrics: t.procedure.output(MetricsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMetricsEndpoints: t.procedure.output(MetricsEndpointsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
