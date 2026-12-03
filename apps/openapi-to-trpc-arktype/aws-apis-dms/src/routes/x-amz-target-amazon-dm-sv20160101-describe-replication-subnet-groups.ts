import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeReplicationSubnetGroupsResponseSchema, FilterListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeReplicationSubnetGroupsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeReplicationSubnetGroups: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        'Filters?': type(FilterListSchema).and(
          type('unknown').describe(
            '<p>Filters applied to replication subnet groups.</p> <p>Valid filter names: replication-subnet-group-id</p>',
          ),
        ),
      }),
    )
    .output(DescribeReplicationSubnetGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
