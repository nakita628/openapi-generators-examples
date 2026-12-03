import { Elysia } from 'elysia'
import {
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { TagsResourcearnTagkeysModel } from './model'

export const tagsResourcearnTagkeys = new Elysia()
  .model({
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .delete('/tags#resourceArn&tagKeys', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TagsResourcearnTagkeysModel.UntagResourceQuery,
    headers: TagsResourcearnTagkeysModel.UntagResourceHeaders,
    response: {
      204: 'UntagResourceResponse',
      480: 'InvalidRequestException',
      481: 'InternalFailureException',
      482: 'ServiceUnavailableException',
      483: 'ThrottlingException',
      484: 'LimitExceededException',
      485: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Removes the given tags (metadata) from the resource.',
      operationId: 'UntagResource',
    },
  })
