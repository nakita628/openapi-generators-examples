import { initTRPC, TRPCError } from '@trpc/server'
import { RemoveTagsFromOnPremisesInstancesInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006RemoveTagsFromOnPremisesInstancesRouter = t.router({
  postXAmzTargetCodeDeploy20141006RemoveTagsFromOnPremisesInstances: t.procedure
    .input(RemoveTagsFromOnPremisesInstancesInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
