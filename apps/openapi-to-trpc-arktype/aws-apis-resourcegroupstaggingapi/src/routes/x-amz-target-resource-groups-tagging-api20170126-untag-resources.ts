import { initTRPC, TRPCError } from '@trpc/server'
import { UntagResourcesInputSchema, UntagResourcesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetResourceGroupsTaggingAPI20170126UntagResourcesRouter = t.router({
  postXAmzTargetResourceGroupsTaggingAPI20170126UntagResources: t.procedure
    .input(UntagResourcesInputSchema)
    .output(UntagResourcesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
