import { initTRPC, TRPCError } from '@trpc/server'
import { ListTagsForResourceInputSchema, ListTagsForResourceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901ListTagsForResourceRouter = t.router({
  postXAmzTargetMediaStore20170901ListTagsForResource: t.procedure
    .input(ListTagsForResourceInputSchema)
    .output(ListTagsForResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
