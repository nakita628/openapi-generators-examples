import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AliasIdOrArnSchema,
  ArnStringModelSchema,
  DescribeGameSessionDetailsOutputSchema,
  FleetIdOrArnSchema,
  LocationStringModelSchema,
  NonZeroAndMaxStringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeGameSessionDetailsRouter = t.router({
  postXAmzTargetGameLiftDescribeGameSessionDetails: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        'FleetId?': type(FleetIdOrArnSchema).and(
          type('unknown').describe(
            'A unique identifier for the fleet to retrieve all game sessions active on the fleet. You can use either the fleet ID or ARN value.',
          ),
        ),
        'GameSessionId?': type(ArnStringModelSchema).and(
          type('unknown').describe('A unique identifier for the game session to retrieve. '),
        ),
        'AliasId?': type(AliasIdOrArnSchema).and(
          type('unknown').describe(
            'A unique identifier for the alias associated with the fleet to retrieve all game sessions for. You can use either the alias ID or ARN value.',
          ),
        ),
        'Location?': type(LocationStringModelSchema).and(
          type('unknown').describe(
            "A fleet location to get game session details for. You can specify a fleet's home Region or a remote location. Use the Amazon Web Services Region code format, such as <code>us-west-2</code>. ",
          ),
        ),
        'StatusFilter?': type(NonZeroAndMaxStringSchema).and(
          type('unknown').describe(
            'Game session status to filter results on. Possible game session statuses include <code>ACTIVE</code>, <code>TERMINATED</code>, <code>ACTIVATING</code> and <code>TERMINATING</code> (the last two are transitory). ',
          ),
        ),
      }),
    )
    .output(DescribeGameSessionDetailsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
