import { Elysia } from 'elysia'
import {
  InternalServerExceptionSchema,
  ListTagsForResourceResponseSchema,
  ResourceNotFoundExceptionSchema,
  TagMapSchema,
  TagResourceResponseSchema,
  TagValueSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { TagsModel } from './model'

export const tags = new Elysia()
  .model({
    InternalServerException: InternalServerExceptionSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagMap: TagMapSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/tags/:resourceArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TagsModel.ListTagsForResourceParams,
    headers: TagsModel.ListTagsForResourceHeaders,
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'InternalServerException',
      481: 'ValidationException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: ' Retrieves the tags that are associated with a specified flow. ',
      operationId: 'ListTagsForResource',
    },
  })
  .post('/tags/:resourceArn', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TagsModel.TagResourceParams,
    headers: TagsModel.TagResourceHeaders,
    body: TagsModel.TagResourceBody,
    response: {
      200: 'TagResourceResponse',
      480: 'InternalServerException',
      481: 'ValidationException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: ' Applies a tag to the specified flow. ',
      operationId: 'TagResource',
    },
  })
