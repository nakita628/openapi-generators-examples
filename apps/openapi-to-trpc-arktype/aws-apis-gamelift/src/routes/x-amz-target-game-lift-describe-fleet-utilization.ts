import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeFleetUtilizationOutputSchema, FleetIdOrArnListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeFleetUtilizationRouter = t.router({
  postXAmzTargetGameLiftDescribeFleetUtilization: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        'FleetIds?': type(FleetIdOrArnListSchema).and(
          type('unknown').describe(
            'A unique identifier for the fleet to retrieve utilization data for. You can use either the fleet ID or ARN value. To retrieve attributes for all current fleets, do not include this parameter. ',
          ),
        ),
      }),
    )
    .output(DescribeFleetUtilizationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
