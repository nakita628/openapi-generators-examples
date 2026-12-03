import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeReplicationTaskAssessmentRunsResponseSchema,
  FilterListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentRunsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentRuns: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        'Filters?': type(FilterListSchema).and(
          type('unknown').describe(
            '<p>Filters applied to the premigration assessment runs described in the form of key-value pairs.</p> <p>Valid filter names: <code>replication-task-assessment-run-arn</code>, <code>replication-task-arn</code>, <code>replication-instance-arn</code>, <code>status</code> </p>',
          ),
        ),
      }),
    )
    .output(DescribeReplicationTaskAssessmentRunsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
