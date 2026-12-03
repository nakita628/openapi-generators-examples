import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeRecommendationsResponseSchema, FilterListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeRecommendationsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeRecommendations: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'NextToken?': 'string',
        'Filters?': type(FilterListSchema).and(
          type('unknown').describe(
            'Filters applied to the target engine recommendations described in the form of key-value pairs.',
          ),
        ),
      }),
    )
    .output(DescribeRecommendationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
