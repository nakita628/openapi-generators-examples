import { initTRPC, TRPCError } from '@trpc/server'
import { ListTagsForResourceInputSchema, ListTagsForResourceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006ListTagsForResourceRouter = t.router({
  postXAmzTargetCodeDeploy20141006ListTagsForResource: t.procedure
    .input(ListTagsForResourceInputSchema)
    .output(ListTagsForResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
