import { initTRPC, TRPCError } from '@trpc/server'
import { GetJobBookmarkRequestSchema, GetJobBookmarkResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetJobBookmarkRouter = t.router({
  postXAmzTargetAWSGlueGetJobBookmark: t.procedure
    .input(GetJobBookmarkRequestSchema)
    .output(GetJobBookmarkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
