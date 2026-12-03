import { Elysia } from 'elysia'
import {
  DescribeReplicationTaskAssessmentResultsMessageSchema,
  DescribeReplicationTaskAssessmentResultsResponseSchema,
  IntegerOptionalSchema,
  ReplicationTaskAssessmentResultSchema,
  ReplicationTaskAssessmentResultListSchema,
  ResourceNotFoundFaultSchema,
  StringSchema,
  TStampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101DescribereplicationtaskassessmentresultsModel } from './model'

export const xAmzTargetAmazondmsv20160101Describereplicationtaskassessmentresults = new Elysia()
  .model({
    DescribeReplicationTaskAssessmentResultsMessage:
      DescribeReplicationTaskAssessmentResultsMessageSchema,
    DescribeReplicationTaskAssessmentResultsResponse:
      DescribeReplicationTaskAssessmentResultsResponseSchema,
    IntegerOptional: IntegerOptionalSchema,
    ReplicationTaskAssessmentResult: ReplicationTaskAssessmentResultSchema,
    ReplicationTaskAssessmentResultList: ReplicationTaskAssessmentResultListSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    String: StringSchema,
    TStamp: TStampSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAmazondmsv20160101DescribereplicationtaskassessmentresultsModel.DescribeReplicationTaskAssessmentResultsQuery,
      headers:
        XAmzTargetAmazondmsv20160101DescribereplicationtaskassessmentresultsModel.DescribeReplicationTaskAssessmentResultsHeaders,
      body: 'DescribeReplicationTaskAssessmentResultsMessage',
      response: {
        200: 'DescribeReplicationTaskAssessmentResultsResponse',
        480: 'ResourceNotFoundFault',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns the task assessment results from the Amazon S3 bucket that DMS creates in your Amazon Web Services account. This action always returns the latest results.</p> <p>For more information about DMS task assessments, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.AssessmentReport.html">Creating a task assessment report</a> in the <i>Database Migration Service User Guide</i>.</p>',
        operationId: 'DescribeReplicationTaskAssessmentResults',
      },
    },
  )
