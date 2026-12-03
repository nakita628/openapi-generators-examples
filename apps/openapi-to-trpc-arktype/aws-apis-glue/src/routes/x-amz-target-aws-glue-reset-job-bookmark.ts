import { initTRPC, TRPCError } from '@trpc/server'
import { ResetJobBookmarkRequestSchema, ResetJobBookmarkResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueResetJobBookmarkRouter = t.router({
  postXAmzTargetAWSGlueResetJobBookmark: t.procedure
    .input(ResetJobBookmarkRequestSchema)
    .output(ResetJobBookmarkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
