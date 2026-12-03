import { initTRPC, TRPCError } from '@trpc/server'
import { ListTagsForResourceInputSchema, ListTagsForResourceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceListTagsForResourceRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceListTagsForResource: t.procedure
    .input(ListTagsForResourceInputSchema)
    .output(ListTagsForResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
