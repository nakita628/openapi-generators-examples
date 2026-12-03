import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeReplicationTaskIndividualAssessmentsResponseSchema,
  FilterListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeReplicationTaskIndividualAssessmentsRouter =
  t.router({
    postXAmzTargetAmazonDMSv20160101DescribeReplicationTaskIndividualAssessments: t.procedure
      .input(
        type({
          'MaxRecords?': 'string',
          'Marker?': 'string',
          'Filters?': type(FilterListSchema).and(
            type('unknown').describe(
              '<p>Filters applied to the individual assessments described in the form of key-value pairs.</p> <p>Valid filter names: <code>replication-task-assessment-run-arn</code>, <code>replication-task-arn</code>, <code>status</code> </p>',
            ),
          ),
        }),
      )
      .output(DescribeReplicationTaskIndividualAssessmentsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
