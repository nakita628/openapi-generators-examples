import { Elysia } from 'elysia'
import {
  CreateStreamingURLRequestSchema,
  CreateStreamingURLResultSchema,
  InvalidParameterCombinationExceptionSchema,
  LongSchema,
  OperationNotPermittedExceptionSchema,
  ResourceNotAvailableExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StreamingUrlUserIdSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceCreatestreamingurlModel } from './model'

export const xAmzTargetPhotonadminproxyserviceCreatestreamingurl = new Elysia()
  .model({
    CreateStreamingURLRequest: CreateStreamingURLRequestSchema,
    CreateStreamingURLResult: CreateStreamingURLResultSchema,
    InvalidParameterCombinationException: InvalidParameterCombinationExceptionSchema,
    Long: LongSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    ResourceNotAvailableException: ResourceNotAvailableExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StreamingUrlUserId: StreamingUrlUserIdSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=PhotonAdminProxyService.CreateStreamingURL', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetPhotonadminproxyserviceCreatestreamingurlModel.CreateStreamingURLHeaders,
    body: 'CreateStreamingURLRequest',
    response: {
      200: 'CreateStreamingURLResult',
      480: 'ResourceNotFoundException',
      481: 'ResourceNotAvailableException',
      482: 'OperationNotPermittedException',
      483: 'InvalidParameterCombinationException',
    },
    detail: {
      tags: [],
      description:
        'Creates a temporary URL to start an AppStream 2.0 streaming session for the specified user. A streaming URL enables application streaming to be tested without user setup. ',
      operationId: 'CreateStreamingURL',
    },
  })
