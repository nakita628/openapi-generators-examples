import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MetricsSchema } from '../components'

const t = initTRPC.create()

export const metricsJsonRouter = t.router({
  getMetricsJson: t.procedure.output(Schema.toStandardSchemaV1(MetricsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
