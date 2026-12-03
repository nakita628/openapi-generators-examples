import { Elysia } from 'elysia'
import {
  EdgePackagingJobArnSchema,
  EdgePackagingJobStatusSchema,
  EdgePackagingJobSummariesSchema,
  EdgePackagingJobSummarySchema,
  EdgeVersionSchema,
  EntityNameSchema,
  ListEdgePackagingJobsRequestSchema,
  ListEdgePackagingJobsResponseSchema,
  ListEdgePackagingJobsSortBySchema,
  ListMaxResultsSchema,
  NameContainsSchema,
  NextTokenSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListedgepackagingjobsModel } from './model'

export const xAmzTargetSagemakerListedgepackagingjobs = new Elysia()
  .model({
    EdgePackagingJobArn: EdgePackagingJobArnSchema,
    EdgePackagingJobStatus: EdgePackagingJobStatusSchema,
    EdgePackagingJobSummaries: EdgePackagingJobSummariesSchema,
    EdgePackagingJobSummary: EdgePackagingJobSummarySchema,
    EdgeVersion: EdgeVersionSchema,
    EntityName: EntityNameSchema,
    ListEdgePackagingJobsRequest: ListEdgePackagingJobsRequestSchema,
    ListEdgePackagingJobsResponse: ListEdgePackagingJobsResponseSchema,
    ListEdgePackagingJobsSortBy: ListEdgePackagingJobsSortBySchema,
    ListMaxResults: ListMaxResultsSchema,
    NameContains: NameContainsSchema,
    NextToken: NextTokenSchema,
    SortOrder: SortOrderSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListEdgePackagingJobs', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListedgepackagingjobsModel.ListEdgePackagingJobsQuery,
    headers: XAmzTargetSagemakerListedgepackagingjobsModel.ListEdgePackagingJobsHeaders,
    body: 'ListEdgePackagingJobsRequest',
    response: { 200: 'ListEdgePackagingJobsResponse' },
    detail: {
      tags: [],
      description: 'Returns a list of edge packaging jobs.',
      operationId: 'ListEdgePackagingJobs',
    },
  })
