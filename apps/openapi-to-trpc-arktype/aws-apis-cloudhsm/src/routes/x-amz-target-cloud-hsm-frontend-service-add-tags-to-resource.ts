import { initTRPC, TRPCError } from '@trpc/server'
import { AddTagsToResourceRequestSchema, AddTagsToResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceAddTagsToResourceRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceAddTagsToResource: t.procedure
    .input(AddTagsToResourceRequestSchema)
    .output(AddTagsToResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
