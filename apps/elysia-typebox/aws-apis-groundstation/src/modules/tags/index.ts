import { Elysia } from 'elysia'
import {
  DependencyExceptionSchema,
  InvalidParameterExceptionSchema,
  ListTagsForResourceResponseSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  TagResourceResponseSchema,
  TagsMapSchema,
} from '../../components/schemas'
import { TagsModel } from './model'

export const tags = new Elysia()
  .model({
    DependencyException: DependencyExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagsMap: TagsMapSchema,
  })
  .get('/tags/:resourceArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TagsModel.ListTagsForResourceParams,
    headers: TagsModel.ListTagsForResourceHeaders,
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'InvalidParameterException',
      481: 'DependencyException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Returns a list of tags for a specified resource.',
      operationId: 'ListTagsForResource',
    },
  })
  .post('/tags/:resourceArn', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TagsModel.TagResourceParams,
    headers: TagsModel.TagResourceHeaders,
    body: TagsModel.TagResourceBody,
    response: {
      200: 'TagResourceResponse',
      480: 'InvalidParameterException',
      481: 'DependencyException',
      482: 'ResourceNotFoundException',
    },
    detail: { tags: [], description: 'Assigns a tag to a resource.', operationId: 'TagResource' },
  })
