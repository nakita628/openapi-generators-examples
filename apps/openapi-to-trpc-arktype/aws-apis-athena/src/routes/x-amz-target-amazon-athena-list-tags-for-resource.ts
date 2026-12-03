import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AmazonResourceNameSchema, ListTagsForResourceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListTagsForResourceRouter = t.router({
  postXAmzTargetAmazonAthenaListTagsForResource: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ResourceARN: type(AmazonResourceNameSchema).and(
          type('unknown').describe('Lists the tags for the resource with the specified ARN.'),
        ),
      }),
    )
    .output(ListTagsForResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
