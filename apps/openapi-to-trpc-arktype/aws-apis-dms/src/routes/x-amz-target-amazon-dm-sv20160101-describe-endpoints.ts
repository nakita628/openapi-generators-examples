import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeEndpointsResponseSchema, FilterListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeEndpointsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeEndpoints: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        'Filters?': type(FilterListSchema).and(
          type('unknown').describe(
            '<p>Filters applied to the endpoints.</p> <p>Valid filter names: endpoint-arn | endpoint-type | endpoint-id | engine-name</p>',
          ),
        ),
      }),
    )
    .output(DescribeEndpointsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
