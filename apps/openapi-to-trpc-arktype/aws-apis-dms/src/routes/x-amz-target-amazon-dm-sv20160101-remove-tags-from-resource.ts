import { initTRPC, TRPCError } from '@trpc/server'
import {
  RemoveTagsFromResourceMessageSchema,
  RemoveTagsFromResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101RemoveTagsFromResourceRouter = t.router({
  postXAmzTargetAmazonDMSv20160101RemoveTagsFromResource: t.procedure
    .input(RemoveTagsFromResourceMessageSchema)
    .output(RemoveTagsFromResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
