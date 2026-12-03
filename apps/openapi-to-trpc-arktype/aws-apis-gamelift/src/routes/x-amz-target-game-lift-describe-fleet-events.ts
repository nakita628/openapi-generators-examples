import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeFleetEventsOutputSchema, FleetIdOrArnSchema, TimestampSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeFleetEventsRouter = t.router({
  postXAmzTargetGameLiftDescribeFleetEvents: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        FleetId: type(FleetIdOrArnSchema).and(
          type('unknown').describe(
            'A unique identifier for the fleet to get event logs for. You can use either the fleet ID or ARN value.',
          ),
        ),
        'StartTime?': type(TimestampSchema).and(
          type('unknown').describe(
            'The earliest date to retrieve event logs for. If no start time is specified, this call returns entries starting from when the fleet was created to the specified end time. Format is a number expressed in Unix time as milliseconds (ex: "1469498468.057").',
          ),
        ),
        'EndTime?': type(TimestampSchema).and(
          type('unknown').describe(
            'The most recent date to retrieve event logs for. If no end time is specified, this call returns entries from the specified start time up to the present. Format is a number expressed in Unix time as milliseconds (ex: "1469498468.057").',
          ),
        ),
      }),
    )
    .output(DescribeFleetEventsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
