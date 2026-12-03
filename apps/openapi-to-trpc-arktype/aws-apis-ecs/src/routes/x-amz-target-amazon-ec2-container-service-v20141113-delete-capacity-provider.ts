import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteCapacityProviderRequestSchema,
  DeleteCapacityProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113DeleteCapacityProviderRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteCapacityProvider: t.procedure
    .input(DeleteCapacityProviderRequestSchema)
    .output(DeleteCapacityProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
