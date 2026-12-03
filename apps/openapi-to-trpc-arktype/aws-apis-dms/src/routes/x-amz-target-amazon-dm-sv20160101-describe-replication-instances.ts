import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeReplicationInstancesResponseSchema, FilterListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeReplicationInstancesRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeReplicationInstances: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        'Filters?': type(FilterListSchema).and(
          type('unknown').describe(
            '<p>Filters applied to replication instances.</p> <p>Valid filter names: replication-instance-arn | replication-instance-id | replication-instance-class | engine-version</p>',
          ),
        ),
      }),
    )
    .output(DescribeReplicationInstancesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
