import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeTableStatisticsResponseSchema,
  FilterListSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeTableStatisticsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeTableStatistics: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        ReplicationTaskArn: type(StringSchema).and(
          type('unknown').describe('The Amazon Resource Name (ARN) of the replication task.'),
        ),
        'Filters?': type(FilterListSchema).and(
          type('unknown').describe(
            '<p>Filters applied to table statistics.</p> <p>Valid filter names: schema-name | table-name | table-state</p> <p>A combination of filters creates an AND condition where each record matches all specified filters.</p>',
          ),
        ),
      }),
    )
    .output(DescribeTableStatisticsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
