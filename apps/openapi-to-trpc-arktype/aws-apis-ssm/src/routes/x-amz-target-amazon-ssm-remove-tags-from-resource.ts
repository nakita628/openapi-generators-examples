import { initTRPC, TRPCError } from '@trpc/server'
import {
  RemoveTagsFromResourceRequestSchema,
  RemoveTagsFromResourceResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMRemoveTagsFromResourceRouter = t.router({
  postXAmzTargetAmazonSSMRemoveTagsFromResource: t.procedure
    .input(RemoveTagsFromResourceRequestSchema)
    .output(RemoveTagsFromResourceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
