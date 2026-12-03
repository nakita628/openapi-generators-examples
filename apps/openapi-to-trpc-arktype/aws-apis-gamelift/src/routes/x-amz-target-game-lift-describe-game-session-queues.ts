import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeGameSessionQueuesOutputSchema,
  GameSessionQueueNameOrArnListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeGameSessionQueuesRouter = t.router({
  postXAmzTargetGameLiftDescribeGameSessionQueues: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        'Names?': type(GameSessionQueueNameOrArnListSchema).and(
          type('unknown').describe(
            'A list of queue names to retrieve information for. You can use either the queue ID or ARN value. To request settings for all queues, leave this parameter empty. ',
          ),
        ),
      }),
    )
    .output(DescribeGameSessionQueuesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
