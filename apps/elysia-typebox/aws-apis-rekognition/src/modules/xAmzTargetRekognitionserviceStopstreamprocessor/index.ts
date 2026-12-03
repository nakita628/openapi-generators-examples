import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  InternalServerErrorSchema,
  InvalidParameterExceptionSchema,
  ProvisionedThroughputExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StopStreamProcessorRequestSchema,
  StopStreamProcessorResponseSchema,
  StreamProcessorNameSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRekognitionserviceStopstreamprocessorModel } from './model'

export const xAmzTargetRekognitionserviceStopstreamprocessor = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ProvisionedThroughputExceededException: ProvisionedThroughputExceededExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StopStreamProcessorRequest: StopStreamProcessorRequestSchema,
    StopStreamProcessorResponse: StopStreamProcessorResponseSchema,
    StreamProcessorName: StreamProcessorNameSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=RekognitionService.StopStreamProcessor', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRekognitionserviceStopstreamprocessorModel.StopStreamProcessorHeaders,
    body: 'StopStreamProcessorRequest',
    response: {
      200: 'StopStreamProcessorResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerError',
      482: 'ThrottlingException',
      483: 'InvalidParameterException',
      484: 'ResourceNotFoundException',
      485: 'ResourceInUseException',
      486: 'ProvisionedThroughputExceededException',
    },
    detail: {
      tags: [],
      description:
        'Stops a running stream processor that was created by <a>CreateStreamProcessor</a>.',
      operationId: 'StopStreamProcessor',
    },
  })
