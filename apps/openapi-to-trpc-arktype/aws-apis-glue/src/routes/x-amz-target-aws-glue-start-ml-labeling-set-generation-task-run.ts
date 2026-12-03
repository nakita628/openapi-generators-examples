import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartMLLabelingSetGenerationTaskRunRequestSchema,
  StartMLLabelingSetGenerationTaskRunResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueStartMLLabelingSetGenerationTaskRunRouter = t.router({
  postXAmzTargetAWSGlueStartMLLabelingSetGenerationTaskRun: t.procedure
    .input(StartMLLabelingSetGenerationTaskRunRequestSchema)
    .output(StartMLLabelingSetGenerationTaskRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
