import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeRecommendationLimitationsResponseSchema, FilterListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeRecommendationLimitationsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeRecommendationLimitations: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'NextToken?': 'string',
        'Filters?': type(FilterListSchema).and(
          type('unknown').describe(
            'Filters applied to the limitations described in the form of key-value pairs.',
          ),
        ),
      }),
    )
    .output(DescribeRecommendationLimitationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
