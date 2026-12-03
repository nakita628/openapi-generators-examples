import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const opentelemetryProtoCollectorMetricsV1MetricsServiceRouter = t.router({
  postOpentelemetryProtoCollectorMetricsV1MetricsServiceExport: t.procedure
    .input(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
