import { initTRPC, TRPCError } from '@trpc/server'
import { ListTagsForResourceRequestSchema, ListTagsForResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101ListTagsForResourceRouter = t.router({
  postXAmzTargetTimestream20181101ListTagsForResource: t.procedure
    .input(ListTagsForResourceRequestSchema)
    .output(ListTagsForResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
