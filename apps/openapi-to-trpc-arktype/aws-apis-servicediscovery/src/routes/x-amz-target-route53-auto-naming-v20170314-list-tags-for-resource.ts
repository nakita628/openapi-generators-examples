import { initTRPC, TRPCError } from '@trpc/server'
import { ListTagsForResourceRequestSchema, ListTagsForResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314ListTagsForResourceRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314ListTagsForResource: t.procedure
    .input(ListTagsForResourceRequestSchema)
    .output(ListTagsForResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
