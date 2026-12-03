import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  UntagResourceResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { TagsResourcearnTagkeysModel } from './model'

export const tagsResourcearnTagkeys = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .delete('/tags#resourceArn&tagKeys', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TagsResourcearnTagkeysModel.UntagResourceQuery,
    headers: TagsResourcearnTagkeysModel.UntagResourceHeaders,
    response: {
      204: 'UntagResourceResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'ConflictException',
      483: 'InternalServerException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Removes one or more tags from a resource.',
      operationId: 'UntagResource',
    },
  })
