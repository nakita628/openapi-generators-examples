import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionCancelImportTaskRouter = t.router({
  getActionCancelImportTask: t.procedure
    .input(
      type({
        'CancelReason?': 'string',
        'DryRun?': 'boolean',
        'ImportTaskId?': 'string',
        Action: "'CancelImportTask'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCancelImportTask: t.procedure
    .input(type({ Action: "'CancelImportTask'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
