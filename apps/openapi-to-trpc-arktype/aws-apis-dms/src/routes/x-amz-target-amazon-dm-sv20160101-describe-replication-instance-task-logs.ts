import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeReplicationInstanceTaskLogsResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeReplicationInstanceTaskLogsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeReplicationInstanceTaskLogs: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        ReplicationInstanceArn: type(StringSchema).and(
          type('unknown').describe('The Amazon Resource Name (ARN) of the replication instance.'),
        ),
      }),
    )
    .output(DescribeReplicationInstanceTaskLogsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
