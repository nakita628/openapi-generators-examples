import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateCapacityProviderRequestSchema,
  UpdateCapacityProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113UpdateCapacityProviderRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateCapacityProvider: t.procedure
    .input(UpdateCapacityProviderRequestSchema)
    .output(UpdateCapacityProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
