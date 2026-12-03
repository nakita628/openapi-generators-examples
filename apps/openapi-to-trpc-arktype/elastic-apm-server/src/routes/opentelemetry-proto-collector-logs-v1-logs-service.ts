import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const opentelemetryProtoCollectorLogsV1LogsServiceRouter = t.router({
  postOpentelemetryProtoCollectorLogsV1LogsServiceExport: t.procedure
    .input(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
