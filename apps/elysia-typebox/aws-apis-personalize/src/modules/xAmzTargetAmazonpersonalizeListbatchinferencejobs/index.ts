import { Elysia } from 'elysia'
import {
  ArnSchema,
  BatchInferenceJobSummarySchema,
  BatchInferenceJobsSchema,
  DateSchema,
  FailureReasonSchema,
  InvalidInputExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListBatchInferenceJobsRequestSchema,
  ListBatchInferenceJobsResponseSchema,
  MaxResultsSchema,
  NameSchema,
  NextTokenSchema,
  StatusSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeListbatchinferencejobsModel } from './model'

export const xAmzTargetAmazonpersonalizeListbatchinferencejobs = new Elysia()
  .model({
    Arn: ArnSchema,
    BatchInferenceJobSummary: BatchInferenceJobSummarySchema,
    BatchInferenceJobs: BatchInferenceJobsSchema,
    Date: DateSchema,
    FailureReason: FailureReasonSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListBatchInferenceJobsRequest: ListBatchInferenceJobsRequestSchema,
    ListBatchInferenceJobsResponse: ListBatchInferenceJobsResponseSchema,
    MaxResults: MaxResultsSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    Status: StatusSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonPersonalize.ListBatchInferenceJobs',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAmazonpersonalizeListbatchinferencejobsModel.ListBatchInferenceJobsQuery,
      headers: XAmzTargetAmazonpersonalizeListbatchinferencejobsModel.ListBatchInferenceJobsHeaders,
      body: 'ListBatchInferenceJobsRequest',
      response: {
        200: 'ListBatchInferenceJobsResponse',
        480: 'InvalidInputException',
        481: 'InvalidNextTokenException',
      },
      detail: {
        tags: [],
        description:
          'Gets a list of the batch inference jobs that have been performed off of a solution version.',
        operationId: 'ListBatchInferenceJobs',
      },
    },
  )
