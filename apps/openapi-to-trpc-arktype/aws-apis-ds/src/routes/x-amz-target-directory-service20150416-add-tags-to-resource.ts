import { initTRPC, TRPCError } from '@trpc/server'
import { AddTagsToResourceRequestSchema, AddTagsToResourceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416AddTagsToResourceRouter = t.router({
  postXAmzTargetDirectoryService20150416AddTagsToResource: t.procedure
    .input(AddTagsToResourceRequestSchema)
    .output(AddTagsToResourceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
