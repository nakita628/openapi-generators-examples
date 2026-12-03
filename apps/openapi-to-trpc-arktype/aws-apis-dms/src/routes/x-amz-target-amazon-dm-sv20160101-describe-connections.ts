import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeConnectionsResponseSchema, FilterListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeConnectionsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeConnections: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        'Filters?': type(FilterListSchema).and(
          type('unknown').describe(
            '<p>The filters applied to the connection.</p> <p>Valid filter names: endpoint-arn | replication-instance-arn</p>',
          ),
        ),
      }),
    )
    .output(DescribeConnectionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
