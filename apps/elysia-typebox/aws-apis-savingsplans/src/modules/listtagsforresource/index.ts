import { Elysia } from 'elysia'
import {
  InternalServerExceptionSchema,
  ListTagsForResourceResponseSchema,
  ResourceNotFoundExceptionSchema,
  TagMapSchema,
  TagValueSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ListtagsforresourceModel } from './model'

export const listtagsforresource = new Elysia()
  .model({
    InternalServerException: InternalServerExceptionSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/ListTagsForResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ListtagsforresourceModel.ListTagsForResourceHeaders,
    body: ListtagsforresourceModel.ListTagsForResourceBody,
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Lists the tags for the specified resource.',
      operationId: 'ListTagsForResource',
    },
  })
