import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ChannelArnSchema,
  GetStreamKeyResponseSchema,
  ResourceNotFoundExceptionSchema,
  StreamKeySchema,
  StreamKeyArnSchema,
  StreamKeyValueSchema,
  TagValueSchema,
  TagsSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { GetstreamkeyModel } from './model'

export const getstreamkey = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ChannelArn: ChannelArnSchema,
    GetStreamKeyResponse: GetStreamKeyResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StreamKey: StreamKeySchema,
    StreamKeyArn: StreamKeyArnSchema,
    StreamKeyValue: StreamKeyValueSchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/GetStreamKey', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GetstreamkeyModel.GetStreamKeyHeaders,
    body: GetstreamkeyModel.GetStreamKeyBody,
    response: {
      200: 'GetStreamKeyResponse',
      480: 'ResourceNotFoundException',
      481: 'AccessDeniedException',
      482: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Gets stream-key information for a specified ARN.',
      operationId: 'GetStreamKey',
    },
  })
