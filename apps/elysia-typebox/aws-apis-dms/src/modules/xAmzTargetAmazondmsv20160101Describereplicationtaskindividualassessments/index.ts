import { Elysia } from 'elysia'
import {
  DescribeReplicationTaskIndividualAssessmentsMessageSchema,
  DescribeReplicationTaskIndividualAssessmentsResponseSchema,
  FilterSchema,
  FilterListSchema,
  FilterValueListSchema,
  IntegerOptionalSchema,
  ReplicationTaskIndividualAssessmentSchema,
  ReplicationTaskIndividualAssessmentListSchema,
  ResourceNotFoundFaultSchema,
  StringSchema,
  TStampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101DescribereplicationtaskindividualassessmentsModel } from './model'

export const xAmzTargetAmazondmsv20160101Describereplicationtaskindividualassessments = new Elysia()
  .model({
    DescribeReplicationTaskIndividualAssessmentsMessage:
      DescribeReplicationTaskIndividualAssessmentsMessageSchema,
    DescribeReplicationTaskIndividualAssessmentsResponse:
      DescribeReplicationTaskIndividualAssessmentsResponseSchema,
    Filter: FilterSchema,
    FilterList: FilterListSchema,
    FilterValueList: FilterValueListSchema,
    IntegerOptional: IntegerOptionalSchema,
    ReplicationTaskIndividualAssessment: ReplicationTaskIndividualAssessmentSchema,
    ReplicationTaskIndividualAssessmentList: ReplicationTaskIndividualAssessmentListSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    String: StringSchema,
    TStamp: TStampSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAmazondmsv20160101DescribereplicationtaskindividualassessmentsModel.DescribeReplicationTaskIndividualAssessmentsQuery,
      headers:
        XAmzTargetAmazondmsv20160101DescribereplicationtaskindividualassessmentsModel.DescribeReplicationTaskIndividualAssessmentsHeaders,
      body: 'DescribeReplicationTaskIndividualAssessmentsMessage',
      response: {
        200: 'DescribeReplicationTaskIndividualAssessmentsResponse',
        480: 'ResourceNotFoundFault',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns a paginated list of individual assessments based on filter settings.</p> <p>These filter settings can specify a combination of premigration assessment runs, migration tasks, and assessment status values.</p>',
        operationId: 'DescribeReplicationTaskIndividualAssessments',
      },
    },
  )
