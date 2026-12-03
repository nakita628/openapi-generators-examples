import { Elysia } from 'elysia'
import {
  FailureReasonSchema,
  ListTransformJobsRequestSchema,
  ListTransformJobsResponseSchema,
  MaxResultsSchema,
  NameContainsSchema,
  NextTokenSchema,
  SortBySchema,
  SortOrderSchema,
  TimestampSchema,
  TransformJobArnSchema,
  TransformJobNameSchema,
  TransformJobStatusSchema,
  TransformJobSummariesSchema,
  TransformJobSummarySchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListtransformjobsModel } from './model'

export const xAmzTargetSagemakerListtransformjobs = new Elysia()
  .model({
    FailureReason: FailureReasonSchema,
    ListTransformJobsRequest: ListTransformJobsRequestSchema,
    ListTransformJobsResponse: ListTransformJobsResponseSchema,
    MaxResults: MaxResultsSchema,
    NameContains: NameContainsSchema,
    NextToken: NextTokenSchema,
    SortBy: SortBySchema,
    SortOrder: SortOrderSchema,
    Timestamp: TimestampSchema,
    TransformJobArn: TransformJobArnSchema,
    TransformJobName: TransformJobNameSchema,
    TransformJobStatus: TransformJobStatusSchema,
    TransformJobSummaries: TransformJobSummariesSchema,
    TransformJobSummary: TransformJobSummarySchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListTransformJobs', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListtransformjobsModel.ListTransformJobsQuery,
    headers: XAmzTargetSagemakerListtransformjobsModel.ListTransformJobsHeaders,
    body: 'ListTransformJobsRequest',
    response: { 200: 'ListTransformJobsResponse' },
    detail: { tags: [], description: 'Lists transform jobs.', operationId: 'ListTransformJobs' },
  })
