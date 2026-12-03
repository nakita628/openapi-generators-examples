import { initTRPC, TRPCError } from '@trpc/server'
import { BatchGetBlueprintsRequestSchema, BatchGetBlueprintsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueBatchGetBlueprintsRouter = t.router({
  postXAmzTargetAWSGlueBatchGetBlueprints: t.procedure
    .input(BatchGetBlueprintsRequestSchema)
    .output(BatchGetBlueprintsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
