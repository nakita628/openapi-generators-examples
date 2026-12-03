import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DeleteStreamProcessorRequestSchema,
  DeleteStreamProcessorResponseSchema,
  InternalServerErrorSchema,
  InvalidParameterExceptionSchema,
  ProvisionedThroughputExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StreamProcessorNameSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRekognitionserviceDeletestreamprocessorModel } from './model'

export const xAmzTargetRekognitionserviceDeletestreamprocessor = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeleteStreamProcessorRequest: DeleteStreamProcessorRequestSchema,
    DeleteStreamProcessorResponse: DeleteStreamProcessorResponseSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ProvisionedThroughputExceededException: ProvisionedThroughputExceededExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StreamProcessorName: StreamProcessorNameSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=RekognitionService.DeleteStreamProcessor', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRekognitionserviceDeletestreamprocessorModel.DeleteStreamProcessorHeaders,
    body: 'DeleteStreamProcessorRequest',
    response: {
      200: 'DeleteStreamProcessorResponse',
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
        'Deletes the stream processor identified by <code>Name</code>. You assign the value for <code>Name</code> when you create the stream processor with <a>CreateStreamProcessor</a>. You might not be able to use the same name for a stream processor for a few seconds after calling <code>DeleteStreamProcessor</code>.',
      operationId: 'DeleteStreamProcessor',
    },
  })
