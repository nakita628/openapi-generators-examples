import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutCapacityAssignmentConfigurationInputSchema,
  PutCapacityAssignmentConfigurationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaPutCapacityAssignmentConfigurationRouter = t.router({
  postXAmzTargetAmazonAthenaPutCapacityAssignmentConfiguration: t.procedure
    .input(PutCapacityAssignmentConfigurationInputSchema)
    .output(PutCapacityAssignmentConfigurationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
