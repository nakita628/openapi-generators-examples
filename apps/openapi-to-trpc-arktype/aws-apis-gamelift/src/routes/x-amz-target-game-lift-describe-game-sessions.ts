import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AliasIdOrArnSchema,
  ArnStringModelSchema,
  DescribeGameSessionsOutputSchema,
  FleetIdOrArnSchema,
  LocationStringModelSchema,
  NonZeroAndMaxStringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeGameSessionsRouter = t.router({
  postXAmzTargetGameLiftDescribeGameSessions: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        'FleetId?': type(FleetIdOrArnSchema).and(
          type('unknown').describe(
            'A unique identifier for the fleet to retrieve game sessions for. You can use either the fleet ID or ARN value. ',
          ),
        ),
        'GameSessionId?': type(ArnStringModelSchema).and(
          type('unknown').describe('A unique identifier for the game session to retrieve. '),
        ),
        'AliasId?': type(AliasIdOrArnSchema).and(
          type('unknown').describe(
            'A unique identifier for the alias associated with the fleet to retrieve game sessions for. You can use either the alias ID or ARN value.',
          ),
        ),
        'Location?': type(LocationStringModelSchema).and(
          type('unknown').describe(
            "A fleet location to get game sessions for. You can specify a fleet's home Region or a remote location. Use the Amazon Web Services Region code format, such as <code>us-west-2</code>. ",
          ),
        ),
        'StatusFilter?': type(NonZeroAndMaxStringSchema).and(
          type('unknown').describe(
            'Game session status to filter results on. You can filter on the following states: <code>ACTIVE</code>, <code>TERMINATED</code>, <code>ACTIVATING</code>, and <code>TERMINATING</code>. The last two are transitory and used for only very brief periods of time. ',
          ),
        ),
      }),
    )
    .output(DescribeGameSessionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
