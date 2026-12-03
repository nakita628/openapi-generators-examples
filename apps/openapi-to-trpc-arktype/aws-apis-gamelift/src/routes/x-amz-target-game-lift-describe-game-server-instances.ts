import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeGameServerInstancesOutputSchema,
  GameServerGroupNameOrArnSchema,
  GameServerInstanceIdsSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeGameServerInstancesRouter = t.router({
  postXAmzTargetGameLiftDescribeGameServerInstances: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        GameServerGroupName: type(GameServerGroupNameOrArnSchema).and(
          type('unknown').describe(
            'A unique identifier for the game server group. Use either the name or ARN value.',
          ),
        ),
        'InstanceIds?': type(GameServerInstanceIdsSchema).and(
          type('unknown').describe(
            'The Amazon EC2 instance IDs that you want to retrieve status on. Amazon EC2 instance IDs use a 17-character format, for example: <code>i-1234567890abcdef0</code>. To retrieve all instances in the game server group, leave this parameter empty. ',
          ),
        ),
      }),
    )
    .output(DescribeGameServerInstancesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
