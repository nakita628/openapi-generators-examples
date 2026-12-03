import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateEndpointWeightsAndCapacitiesInputSchema,
  UpdateEndpointWeightsAndCapacitiesOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateEndpointWeightsAndCapacitiesRouter = t.router({
  postXAmzTargetSageMakerUpdateEndpointWeightsAndCapacities: t.procedure
    .input(UpdateEndpointWeightsAndCapacitiesInputSchema)
    .output(UpdateEndpointWeightsAndCapacitiesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
