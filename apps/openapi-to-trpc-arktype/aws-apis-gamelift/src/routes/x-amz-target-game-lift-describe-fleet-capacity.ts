import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeFleetCapacityOutputSchema, FleetIdOrArnListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeFleetCapacityRouter = t.router({
  postXAmzTargetGameLiftDescribeFleetCapacity: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        'FleetIds?': type(FleetIdOrArnListSchema).and(
          type('unknown').describe(
            'A unique identifier for the fleet to retrieve capacity information for. You can use either the fleet ID or ARN value. Leave this parameter empty to retrieve capacity information for all fleets.',
          ),
        ),
      }),
    )
    .output(DescribeFleetCapacityOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
