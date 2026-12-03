import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeFleetLocationAttributesOutputSchema,
  FleetIdOrArnSchema,
  LocationListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeFleetLocationAttributesRouter = t.router({
  postXAmzTargetGameLiftDescribeFleetLocationAttributes: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        FleetId: type(FleetIdOrArnSchema).and(
          type('unknown').describe(
            'A unique identifier for the fleet to retrieve remote locations for. You can use either the fleet ID or ARN value.',
          ),
        ),
        'Locations?': type(LocationListSchema).and(
          type('unknown').describe(
            'A list of fleet locations to retrieve information for. Specify locations in the form of an Amazon Web Services Region code, such as <code>us-west-2</code>.',
          ),
        ),
      }),
    )
    .output(DescribeFleetLocationAttributesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
