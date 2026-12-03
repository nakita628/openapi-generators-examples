import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const opentelemetryProtoCollectorTraceV1TraceServiceRouter = t.router({
  postOpentelemetryProtoCollectorTraceV1TraceServiceExport: t.procedure
    .input(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
