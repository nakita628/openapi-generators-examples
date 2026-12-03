import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FleetIdOrArnSchema,
  ListComputeOutputSchema,
  LocationStringModelSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftListComputeRouter = t.router({
  postXAmzTargetGameLiftListCompute: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        FleetId: type(FleetIdOrArnSchema).and(
          type('unknown').describe(
            'A unique identifier for the fleet the compute resources are registered to.',
          ),
        ),
        'Location?': type(LocationStringModelSchema).and(
          type('unknown').describe(
            'The name of the custom location that the compute resources are assigned to.',
          ),
        ),
      }),
    )
    .output(ListComputeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
