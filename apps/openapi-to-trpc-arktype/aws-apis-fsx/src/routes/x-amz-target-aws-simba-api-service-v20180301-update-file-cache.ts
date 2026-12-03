import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateFileCacheRequestSchema, UpdateFileCacheResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301UpdateFileCacheRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301UpdateFileCache: t.procedure
    .input(UpdateFileCacheRequestSchema)
    .output(UpdateFileCacheResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
