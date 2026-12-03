import { Elysia } from 'elysia'
import {
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  ListTagsForResourceResponseSchema,
  ResourceNotFoundExceptionSchema,
  TagMapSchema,
  TagResourceResponseSchema,
  TagValueSchema,
} from '../../components/schemas'
import { TagsModel } from './model'

export const tags = new Elysia()
  .model({
    InternalException: InternalExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagMap: TagMapSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
  })
  .get('/tags/:ResourceArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TagsModel.ListTagsForResourceParams,
    headers: TagsModel.ListTagsForResourceHeaders,
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Returns a list of tags associated with a resource.',
      operationId: 'ListTagsForResource',
    },
  })
  .post('/tags/:ResourceArn', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TagsModel.TagResourceParams,
    headers: TagsModel.TagResourceHeaders,
    body: TagsModel.TagResourceBody,
    response: {
      200: 'TagResourceResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Adds one or more tags to a resource.',
      operationId: 'TagResource',
    },
  })
