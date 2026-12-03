import { initTRPC, TRPCError } from '@trpc/server'
import { AddTagsToResourceMessageSchema, AddTagsToResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101AddTagsToResourceRouter = t.router({
  postXAmzTargetAmazonDMSv20160101AddTagsToResource: t.procedure
    .input(AddTagsToResourceMessageSchema)
    .output(AddTagsToResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
