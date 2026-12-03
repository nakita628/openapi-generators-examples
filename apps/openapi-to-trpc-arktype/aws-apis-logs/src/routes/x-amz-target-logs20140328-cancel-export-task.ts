import { initTRPC, TRPCError } from '@trpc/server'
import { CancelExportTaskRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328CancelExportTaskRouter = t.router({
  postXAmzTargetLogs20140328CancelExportTask: t.procedure
    .input(CancelExportTaskRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
