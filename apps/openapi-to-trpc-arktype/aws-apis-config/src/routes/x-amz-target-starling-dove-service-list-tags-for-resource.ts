import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AmazonResourceNameSchema, ListTagsForResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceListTagsForResourceRouter = t.router({
  postXAmzTargetStarlingDoveServiceListTagsForResource: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        ResourceArn: type(AmazonResourceNameSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) that identifies the resource for which to list the tags. Currently, the supported resources are <code>ConfigRule</code>, <code>ConfigurationAggregator</code> and <code>AggregatorAuthorization</code>.',
          ),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
