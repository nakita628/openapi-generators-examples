import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ChannelArnSchema,
  CreateStreamKeyResponseSchema,
  PendingVerificationSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  StreamKeySchema,
  StreamKeyArnSchema,
  StreamKeyValueSchema,
  TagValueSchema,
  TagsSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { CreatestreamkeyModel } from './model'

export const createstreamkey = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ChannelArn: ChannelArnSchema,
    CreateStreamKeyResponse: CreateStreamKeyResponseSchema,
    PendingVerification: PendingVerificationSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    StreamKey: StreamKeySchema,
    StreamKeyArn: StreamKeyArnSchema,
    StreamKeyValue: StreamKeyValueSchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/CreateStreamKey', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CreatestreamkeyModel.CreateStreamKeyHeaders,
    body: CreatestreamkeyModel.CreateStreamKeyBody,
    response: {
      200: 'CreateStreamKeyResponse',
      480: 'ResourceNotFoundException',
      481: 'AccessDeniedException',
      482: 'ValidationException',
      483: 'PendingVerification',
      484: 'ServiceQuotaExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a stream key, used to initiate a stream, for the specified channel ARN.</p> <p>Note that <a>CreateChannel</a> creates a stream key. If you subsequently use CreateStreamKey on the same channel, it will fail because a stream key already exists and there is a limit of 1 stream key per channel. To reset the stream key on a channel, use <a>DeleteStreamKey</a> and then CreateStreamKey.</p>',
      operationId: 'CreateStreamKey',
    },
  })
