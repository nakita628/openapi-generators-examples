import { Elysia } from 'elysia'
import {
  DescribeReplicationTaskAssessmentRunsMessageSchema,
  DescribeReplicationTaskAssessmentRunsResponseSchema,
  FilterSchema,
  FilterListSchema,
  FilterValueListSchema,
  IntegerSchema,
  IntegerOptionalSchema,
  ReplicationTaskAssessmentRunSchema,
  ReplicationTaskAssessmentRunListSchema,
  ReplicationTaskAssessmentRunProgressSchema,
  ResourceNotFoundFaultSchema,
  StringSchema,
  TStampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101DescribereplicationtaskassessmentrunsModel } from './model'

export const xAmzTargetAmazondmsv20160101Describereplicationtaskassessmentruns = new Elysia()
  .model({
    DescribeReplicationTaskAssessmentRunsMessage:
      DescribeReplicationTaskAssessmentRunsMessageSchema,
    DescribeReplicationTaskAssessmentRunsResponse:
      DescribeReplicationTaskAssessmentRunsResponseSchema,
    Filter: FilterSchema,
    FilterList: FilterListSchema,
    FilterValueList: FilterValueListSchema,
    Integer: IntegerSchema,
    IntegerOptional: IntegerOptionalSchema,
    ReplicationTaskAssessmentRun: ReplicationTaskAssessmentRunSchema,
    ReplicationTaskAssessmentRunList: ReplicationTaskAssessmentRunListSchema,
    ReplicationTaskAssessmentRunProgress: ReplicationTaskAssessmentRunProgressSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    String: StringSchema,
    TStamp: TStampSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAmazondmsv20160101DescribereplicationtaskassessmentrunsModel.DescribeReplicationTaskAssessmentRunsQuery,
      headers:
        XAmzTargetAmazondmsv20160101DescribereplicationtaskassessmentrunsModel.DescribeReplicationTaskAssessmentRunsHeaders,
      body: 'DescribeReplicationTaskAssessmentRunsMessage',
      response: {
        200: 'DescribeReplicationTaskAssessmentRunsResponse',
        480: 'ResourceNotFoundFault',
      },
      detail: {
        tags: [],
        description:
          "<p>Returns a paginated list of premigration assessment runs based on filter settings.</p> <p>These filter settings can specify a combination of premigration assessment runs, migration tasks, replication instances, and assessment run status values.</p> <note> <p>This operation doesn't return information about individual assessments. For this information, see the <code>DescribeReplicationTaskIndividualAssessments</code> operation. </p> </note>",
        operationId: 'DescribeReplicationTaskAssessmentRuns',
      },
    },
  )
