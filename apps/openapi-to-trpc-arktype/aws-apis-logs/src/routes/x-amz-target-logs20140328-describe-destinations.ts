import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeDestinationsResponseSchema, DestinationNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DescribeDestinationsRouter = t.router({
  postXAmzTargetLogs20140328DescribeDestinations: t.procedure
    .input(
      type({
        'limit?': 'string',
        'nextToken?': 'string',
        'DestinationNamePrefix?': type(DestinationNameSchema).and(
          type('unknown').describe(
            "The prefix to match. If you don't specify a value, no prefix filter is applied.",
          ),
        ),
      }),
    )
    .output(DescribeDestinationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
