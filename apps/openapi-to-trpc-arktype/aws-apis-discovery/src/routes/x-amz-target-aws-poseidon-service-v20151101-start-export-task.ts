import { initTRPC, TRPCError } from '@trpc/server'
import { StartExportTaskRequestSchema, StartExportTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101StartExportTaskRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101StartExportTask: t.procedure
    .input(StartExportTaskRequestSchema)
    .output(StartExportTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
