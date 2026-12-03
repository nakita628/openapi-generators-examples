import { initTRPC, TRPCError } from '@trpc/server'
import {
  RemoveTagsFromResourceRequestSchema,
  RemoveTagsFromResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceRemoveTagsFromResourceRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceRemoveTagsFromResource: t.procedure
    .input(RemoveTagsFromResourceRequestSchema)
    .output(RemoveTagsFromResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
