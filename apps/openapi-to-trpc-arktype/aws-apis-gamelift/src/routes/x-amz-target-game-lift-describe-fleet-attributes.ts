import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeFleetAttributesOutputSchema, FleetIdOrArnListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeFleetAttributesRouter = t.router({
  postXAmzTargetGameLiftDescribeFleetAttributes: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        'FleetIds?': type(FleetIdOrArnListSchema).and(
          type('unknown').describe(
            'A list of unique fleet identifiers to retrieve attributes for. You can use either the fleet ID or ARN value. To retrieve attributes for all current fleets, do not include this parameter. ',
          ),
        ),
      }),
    )
    .output(DescribeFleetAttributesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
