import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  HomeRegionNotSetExceptionSchema,
  InternalServerErrorSchema,
  InvalidInputExceptionSchema,
  ListProgressUpdateStreamsRequestSchema,
  ListProgressUpdateStreamsResultSchema,
  MaxResultsSchema,
  ProgressUpdateStreamSchema,
  ProgressUpdateStreamSummarySchema,
  ProgressUpdateStreamSummaryListSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  TokenSchema,
} from '../../components/schemas'
import { XAmzTargetAwsmigrationhubListprogressupdatestreamsModel } from './model'

export const xAmzTargetAwsmigrationhubListprogressupdatestreams = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    HomeRegionNotSetException: HomeRegionNotSetExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListProgressUpdateStreamsRequest: ListProgressUpdateStreamsRequestSchema,
    ListProgressUpdateStreamsResult: ListProgressUpdateStreamsResultSchema,
    MaxResults: MaxResultsSchema,
    ProgressUpdateStream: ProgressUpdateStreamSchema,
    ProgressUpdateStreamSummary: ProgressUpdateStreamSummarySchema,
    ProgressUpdateStreamSummaryList: ProgressUpdateStreamSummaryListSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Token: TokenSchema,
  })
  .post(
    '/#X-Amz-Target=AWSMigrationHub.ListProgressUpdateStreams',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAwsmigrationhubListprogressupdatestreamsModel.ListProgressUpdateStreamsQuery,
      headers:
        XAmzTargetAwsmigrationhubListprogressupdatestreamsModel.ListProgressUpdateStreamsHeaders,
      body: 'ListProgressUpdateStreamsRequest',
      response: {
        200: 'ListProgressUpdateStreamsResult',
        480: 'AccessDeniedException',
        481: 'ThrottlingException',
        482: 'InternalServerError',
        483: 'ServiceUnavailableException',
        484: 'InvalidInputException',
        485: 'HomeRegionNotSetException',
      },
      detail: {
        tags: [],
        description:
          'Lists progress update streams associated with the user account making this call.',
        operationId: 'ListProgressUpdateStreams',
      },
    },
  )
