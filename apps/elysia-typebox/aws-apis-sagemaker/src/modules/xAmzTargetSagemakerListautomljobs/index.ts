import { Elysia } from 'elysia'
import {
  AutoMLFailureReasonSchema,
  AutoMLJobArnSchema,
  AutoMLJobNameSchema,
  AutoMLJobSecondaryStatusSchema,
  AutoMLJobStatusSchema,
  AutoMLJobSummariesSchema,
  AutoMLJobSummarySchema,
  AutoMLMaxResultsSchema,
  AutoMLNameContainsSchema,
  AutoMLPartialFailureReasonSchema,
  AutoMLPartialFailureReasonsSchema,
  AutoMLSortBySchema,
  AutoMLSortOrderSchema,
  ListAutoMLJobsRequestSchema,
  ListAutoMLJobsResponseSchema,
  NextTokenSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListautomljobsModel } from './model'

export const xAmzTargetSagemakerListautomljobs = new Elysia()
  .model({
    AutoMLFailureReason: AutoMLFailureReasonSchema,
    AutoMLJobArn: AutoMLJobArnSchema,
    AutoMLJobName: AutoMLJobNameSchema,
    AutoMLJobSecondaryStatus: AutoMLJobSecondaryStatusSchema,
    AutoMLJobStatus: AutoMLJobStatusSchema,
    AutoMLJobSummaries: AutoMLJobSummariesSchema,
    AutoMLJobSummary: AutoMLJobSummarySchema,
    AutoMLMaxResults: AutoMLMaxResultsSchema,
    AutoMLNameContains: AutoMLNameContainsSchema,
    AutoMLPartialFailureReason: AutoMLPartialFailureReasonSchema,
    AutoMLPartialFailureReasons: AutoMLPartialFailureReasonsSchema,
    AutoMLSortBy: AutoMLSortBySchema,
    AutoMLSortOrder: AutoMLSortOrderSchema,
    ListAutoMLJobsRequest: ListAutoMLJobsRequestSchema,
    ListAutoMLJobsResponse: ListAutoMLJobsResponseSchema,
    NextToken: NextTokenSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListAutoMLJobs', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListautomljobsModel.ListAutoMLJobsQuery,
    headers: XAmzTargetSagemakerListautomljobsModel.ListAutoMLJobsHeaders,
    body: 'ListAutoMLJobsRequest',
    response: { 200: 'ListAutoMLJobsResponse' },
    detail: { tags: [], description: 'Request a list of jobs.', operationId: 'ListAutoMLJobs' },
  })
