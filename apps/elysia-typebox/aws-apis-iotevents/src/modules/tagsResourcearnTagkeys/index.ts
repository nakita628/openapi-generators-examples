import { Elysia } from 'elysia'
import {
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { TagsResourcearnTagkeysModel } from './model'

export const tagsResourcearnTagkeys = new Elysia()
  .model({
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .delete('/tags#resourceArn&tagKeys', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TagsResourcearnTagkeysModel.UntagResourceQuery,
    headers: TagsResourcearnTagkeysModel.UntagResourceHeaders,
    response: {
      200: 'UntagResourceResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'ResourceInUseException',
      483: 'ThrottlingException',
      484: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description: 'Removes the given tags (metadata) from the resource.',
      operationId: 'UntagResource',
    },
  })
