import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeActivationsFilterListSchema, DescribeActivationsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeActivationsRouter = t.router({
  postXAmzTargetAmazonSSMDescribeActivations: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filters?': type(DescribeActivationsFilterListSchema).and(
          type('unknown').describe('A filter to view information about your activations.'),
        ),
      }),
    )
    .output(DescribeActivationsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
