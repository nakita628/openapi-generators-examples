import { Elysia } from 'elysia'
import {
  ExitMessageSchema,
  FailureReasonSchema,
  ListProcessingJobsRequestSchema,
  ListProcessingJobsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ProcessingJobArnSchema,
  ProcessingJobNameSchema,
  ProcessingJobStatusSchema,
  ProcessingJobSummariesSchema,
  ProcessingJobSummarySchema,
  SortBySchema,
  SortOrderSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListprocessingjobsModel } from './model'

export const xAmzTargetSagemakerListprocessingjobs = new Elysia()
  .model({
    ExitMessage: ExitMessageSchema,
    FailureReason: FailureReasonSchema,
    ListProcessingJobsRequest: ListProcessingJobsRequestSchema,
    ListProcessingJobsResponse: ListProcessingJobsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ProcessingJobArn: ProcessingJobArnSchema,
    ProcessingJobName: ProcessingJobNameSchema,
    ProcessingJobStatus: ProcessingJobStatusSchema,
    ProcessingJobSummaries: ProcessingJobSummariesSchema,
    ProcessingJobSummary: ProcessingJobSummarySchema,
    SortBy: SortBySchema,
    SortOrder: SortOrderSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListProcessingJobs', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListprocessingjobsModel.ListProcessingJobsQuery,
    headers: XAmzTargetSagemakerListprocessingjobsModel.ListProcessingJobsHeaders,
    body: 'ListProcessingJobsRequest',
    response: { 200: 'ListProcessingJobsResponse' },
    detail: {
      tags: [],
      description: 'Lists processing jobs that satisfy various filters.',
      operationId: 'ListProcessingJobs',
    },
  })
