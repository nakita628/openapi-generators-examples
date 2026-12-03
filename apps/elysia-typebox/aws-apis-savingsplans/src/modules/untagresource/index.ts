import { Elysia } from 'elysia'
import {
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagKeySchema,
  UntagResourceResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { UntagresourceModel } from './model'

export const untagresource = new Elysia()
  .model({
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagKey: TagKeySchema,
    UntagResourceResponse: UntagResourceResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UntagresourceModel.UntagResourceHeaders,
    body: UntagresourceModel.UntagResourceBody,
    response: {
      200: 'UntagResourceResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Removes the specified tags from the specified resource.',
      operationId: 'UntagResource',
    },
  })
