import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  InternalServerErrorSchema,
  InvalidPaginationTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  ListStreamProcessorsRequestSchema,
  ListStreamProcessorsResponseSchema,
  MaxResultsSchema,
  PaginationTokenSchema,
  ProvisionedThroughputExceededExceptionSchema,
  StreamProcessorSchema,
  StreamProcessorListSchema,
  StreamProcessorNameSchema,
  StreamProcessorStatusSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRekognitionserviceListstreamprocessorsModel } from './model'

export const xAmzTargetRekognitionserviceListstreamprocessors = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidPaginationTokenException: InvalidPaginationTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListStreamProcessorsRequest: ListStreamProcessorsRequestSchema,
    ListStreamProcessorsResponse: ListStreamProcessorsResponseSchema,
    MaxResults: MaxResultsSchema,
    PaginationToken: PaginationTokenSchema,
    ProvisionedThroughputExceededException: ProvisionedThroughputExceededExceptionSchema,
    StreamProcessor: StreamProcessorSchema,
    StreamProcessorList: StreamProcessorListSchema,
    StreamProcessorName: StreamProcessorNameSchema,
    StreamProcessorStatus: StreamProcessorStatusSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=RekognitionService.ListStreamProcessors',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetRekognitionserviceListstreamprocessorsModel.ListStreamProcessorsQuery,
      headers: XAmzTargetRekognitionserviceListstreamprocessorsModel.ListStreamProcessorsHeaders,
      body: 'ListStreamProcessorsRequest',
      response: {
        200: 'ListStreamProcessorsResponse',
        480: 'AccessDeniedException',
        481: 'InternalServerError',
        482: 'ThrottlingException',
        483: 'InvalidParameterException',
        484: 'InvalidPaginationTokenException',
        485: 'ProvisionedThroughputExceededException',
      },
      detail: {
        tags: [],
        description:
          'Gets a list of stream processors that you have created with <a>CreateStreamProcessor</a>. ',
        operationId: 'ListStreamProcessors',
      },
    },
  )
