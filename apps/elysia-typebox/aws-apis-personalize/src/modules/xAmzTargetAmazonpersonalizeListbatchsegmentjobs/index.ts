import { Elysia } from 'elysia'
import {
  ArnSchema,
  BatchSegmentJobSummarySchema,
  BatchSegmentJobsSchema,
  DateSchema,
  FailureReasonSchema,
  InvalidInputExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListBatchSegmentJobsRequestSchema,
  ListBatchSegmentJobsResponseSchema,
  MaxResultsSchema,
  NameSchema,
  NextTokenSchema,
  StatusSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeListbatchsegmentjobsModel } from './model'

export const xAmzTargetAmazonpersonalizeListbatchsegmentjobs = new Elysia()
  .model({
    Arn: ArnSchema,
    BatchSegmentJobSummary: BatchSegmentJobSummarySchema,
    BatchSegmentJobs: BatchSegmentJobsSchema,
    Date: DateSchema,
    FailureReason: FailureReasonSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListBatchSegmentJobsRequest: ListBatchSegmentJobsRequestSchema,
    ListBatchSegmentJobsResponse: ListBatchSegmentJobsResponseSchema,
    MaxResults: MaxResultsSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    Status: StatusSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.ListBatchSegmentJobs', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonpersonalizeListbatchsegmentjobsModel.ListBatchSegmentJobsQuery,
    headers: XAmzTargetAmazonpersonalizeListbatchsegmentjobsModel.ListBatchSegmentJobsHeaders,
    body: 'ListBatchSegmentJobsRequest',
    response: {
      200: 'ListBatchSegmentJobsResponse',
      480: 'InvalidInputException',
      481: 'InvalidNextTokenException',
    },
    detail: {
      tags: [],
      description:
        'Gets a list of the batch segment jobs that have been performed off of a solution version that you specify.',
      operationId: 'ListBatchSegmentJobs',
    },
  })
