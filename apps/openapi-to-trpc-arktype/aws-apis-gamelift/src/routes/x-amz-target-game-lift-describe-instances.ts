import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeInstancesOutputSchema,
  FleetIdOrArnSchema,
  InstanceIdSchema,
  LocationStringModelSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeInstancesRouter = t.router({
  postXAmzTargetGameLiftDescribeInstances: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        FleetId: type(FleetIdOrArnSchema).and(
          type('unknown').describe(
            'A unique identifier for the fleet to retrieve instance information for. You can use either the fleet ID or ARN value.',
          ),
        ),
        'InstanceId?': type(InstanceIdSchema).and(
          type('unknown').describe(
            'A unique identifier for an instance to retrieve. Specify an instance ID or leave blank to retrieve all instances in the fleet.',
          ),
        ),
        'Location?': type(LocationStringModelSchema).and(
          type('unknown').describe(
            'The name of a location to retrieve instance information for, in the form of an Amazon Web Services Region code such as <code>us-west-2</code>. ',
          ),
        ),
      }),
    )
    .output(DescribeInstancesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
