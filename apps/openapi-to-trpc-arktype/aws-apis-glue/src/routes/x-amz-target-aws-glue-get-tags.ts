import { initTRPC, TRPCError } from '@trpc/server'
import { GetTagsRequestSchema, GetTagsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetTagsRouter = t.router({
  postXAmzTargetAWSGlueGetTags: t.procedure
    .input(GetTagsRequestSchema)
    .output(GetTagsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
