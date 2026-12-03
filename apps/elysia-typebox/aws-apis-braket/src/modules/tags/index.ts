import { Elysia } from 'elysia'
import {
  InternalServiceExceptionSchema,
  ListTagsForResourceResponseSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  TagResourceResponseSchema,
  TagsMapSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { TagsModel } from './model'

export const tags = new Elysia()
  .model({
    InternalServiceException: InternalServiceExceptionSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagsMap: TagsMapSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/tags/:resourceArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TagsModel.ListTagsForResourceParams,
    headers: TagsModel.ListTagsForResourceHeaders,
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'ResourceNotFoundException',
      481: 'InternalServiceException',
      482: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Shows the tags associated with this resource.',
      operationId: 'ListTagsForResource',
    },
  })
  .post('/tags/:resourceArn', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TagsModel.TagResourceParams,
    headers: TagsModel.TagResourceHeaders,
    body: TagsModel.TagResourceBody,
    response: {
      200: 'TagResourceResponse',
      480: 'ResourceNotFoundException',
      481: 'InternalServiceException',
      482: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Add a tag to the specified resource.',
      operationId: 'TagResource',
    },
  })
