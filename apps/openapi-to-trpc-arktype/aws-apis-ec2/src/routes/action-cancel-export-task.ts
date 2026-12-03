import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionCancelExportTaskRouter = t.router({
  getActionCancelExportTask: t.procedure
    .input(type({ ExportTaskId: 'string', Action: "'CancelExportTask'", Version: "'2016-11-15'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCancelExportTask: t.procedure
    .input(type({ Action: "'CancelExportTask'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
