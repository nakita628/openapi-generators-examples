import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartImportLabelsTaskRunRequestSchema,
  StartImportLabelsTaskRunResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueStartImportLabelsTaskRunRouter = t.router({
  postXAmzTargetAWSGlueStartImportLabelsTaskRun: t.procedure
    .input(StartImportLabelsTaskRunRequestSchema)
    .output(StartImportLabelsTaskRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
