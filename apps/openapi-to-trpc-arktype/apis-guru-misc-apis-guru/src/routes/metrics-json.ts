import { initTRPC, TRPCError } from '@trpc/server'
import { MetricsSchema } from '../components'

const t = initTRPC.create()

export const metricsJsonRouter = t.router({
  getMetricsJson: t.procedure.output(MetricsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
