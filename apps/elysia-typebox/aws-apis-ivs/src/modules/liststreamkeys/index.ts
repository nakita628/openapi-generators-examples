import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ChannelArnSchema,
  ListStreamKeysResponseSchema,
  PaginationTokenSchema,
  ResourceNotFoundExceptionSchema,
  StreamKeyArnSchema,
  StreamKeyListSchema,
  StreamKeySummarySchema,
  TagValueSchema,
  TagsSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ListstreamkeysModel } from './model'

export const liststreamkeys = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ChannelArn: ChannelArnSchema,
    ListStreamKeysResponse: ListStreamKeysResponseSchema,
    PaginationToken: PaginationTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StreamKeyArn: StreamKeyArnSchema,
    StreamKeyList: StreamKeyListSchema,
    StreamKeySummary: StreamKeySummarySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/ListStreamKeys', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListstreamkeysModel.ListStreamKeysQuery,
    headers: ListstreamkeysModel.ListStreamKeysHeaders,
    body: ListstreamkeysModel.ListStreamKeysBody,
    response: {
      200: 'ListStreamKeysResponse',
      480: 'ResourceNotFoundException',
      481: 'AccessDeniedException',
      482: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Gets summary information about stream keys for the specified channel.',
      operationId: 'ListStreamKeys',
    },
  })
