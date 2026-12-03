import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetCapacityAssignmentConfigurationInputSchema,
  GetCapacityAssignmentConfigurationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaGetCapacityAssignmentConfigurationRouter = t.router({
  postXAmzTargetAmazonAthenaGetCapacityAssignmentConfiguration: t.procedure
    .input(GetCapacityAssignmentConfigurationInputSchema)
    .output(GetCapacityAssignmentConfigurationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
