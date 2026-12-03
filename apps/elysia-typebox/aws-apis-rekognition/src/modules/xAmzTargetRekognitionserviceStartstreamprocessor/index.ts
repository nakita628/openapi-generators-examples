import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  InternalServerErrorSchema,
  InvalidParameterExceptionSchema,
  KinesisVideoStreamFragmentNumberSchema,
  KinesisVideoStreamStartSelectorSchema,
  MaxDurationInSecondsULongSchema,
  ProvisionedThroughputExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StartStreamProcessorRequestSchema,
  StartStreamProcessorResponseSchema,
  StartStreamProcessorSessionIdSchema,
  StreamProcessingStartSelectorSchema,
  StreamProcessingStopSelectorSchema,
  StreamProcessorNameSchema,
  ThrottlingExceptionSchema,
  ULongSchema,
} from '../../components/schemas'
import { XAmzTargetRekognitionserviceStartstreamprocessorModel } from './model'

export const xAmzTargetRekognitionserviceStartstreamprocessor = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    KinesisVideoStreamFragmentNumber: KinesisVideoStreamFragmentNumberSchema,
    KinesisVideoStreamStartSelector: KinesisVideoStreamStartSelectorSchema,
    MaxDurationInSecondsULong: MaxDurationInSecondsULongSchema,
    ProvisionedThroughputExceededException: ProvisionedThroughputExceededExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StartStreamProcessorRequest: StartStreamProcessorRequestSchema,
    StartStreamProcessorResponse: StartStreamProcessorResponseSchema,
    StartStreamProcessorSessionId: StartStreamProcessorSessionIdSchema,
    StreamProcessingStartSelector: StreamProcessingStartSelectorSchema,
    StreamProcessingStopSelector: StreamProcessingStopSelectorSchema,
    StreamProcessorName: StreamProcessorNameSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ULong: ULongSchema,
  })
  .post('/#X-Amz-Target=RekognitionService.StartStreamProcessor', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRekognitionserviceStartstreamprocessorModel.StartStreamProcessorHeaders,
    body: 'StartStreamProcessorRequest',
    response: {
      200: 'StartStreamProcessorResponse',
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
        '<p>Starts processing a stream processor. You create a stream processor by calling <a>CreateStreamProcessor</a>. To tell <code>StartStreamProcessor</code> which stream processor to start, use the value of the <code>Name</code> field specified in the call to <code>CreateStreamProcessor</code>.</p> <p>If you are using a label detection stream processor to detect labels, you need to provide a <code>Start selector</code> and a <code>Stop selector</code> to determine the length of the stream processing time.</p>',
      operationId: 'StartStreamProcessor',
    },
  })
