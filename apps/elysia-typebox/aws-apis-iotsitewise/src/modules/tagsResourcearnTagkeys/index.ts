import { Elysia } from 'elysia'
import {
  ConflictingOperationExceptionSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  UnauthorizedExceptionSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { TagsResourcearnTagkeysModel } from './model'

export const tagsResourcearnTagkeys = new Elysia()
  .model({
    ConflictingOperationException: ConflictingOperationExceptionSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .delete('/tags#resourceArn&tagKeys', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TagsResourcearnTagkeysModel.UntagResourceQuery,
    headers: TagsResourcearnTagkeysModel.UntagResourceHeaders,
    response: {
      200: 'UntagResourceResponse',
      480: 'InvalidRequestException',
      481: 'InternalFailureException',
      482: 'ThrottlingException',
      483: 'ResourceNotFoundException',
      484: 'ConflictingOperationException',
      485: 'LimitExceededException',
      486: 'UnauthorizedException',
    },
    detail: {
      tags: [],
      description: 'Removes a tag from an IoT SiteWise resource.',
      operationId: 'UntagResource',
    },
  })
