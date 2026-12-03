import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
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
    AccessDeniedException: AccessDeniedExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagMap: TagMapSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/tags/:ResourceArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TagsModel.ListTagsForResourceParams,
    headers: TagsModel.ListTagsForResourceHeaders,
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ValidationException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Returns the tag values that are assigned to a behavior graph.',
      operationId: 'ListTagsForResource',
    },
  })
  .post('/tags/:ResourceArn', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TagsModel.TagResourceParams,
    headers: TagsModel.TagResourceHeaders,
    body: TagsModel.TagResourceBody,
    response: {
      204: 'TagResourceResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ValidationException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Applies tag values to a behavior graph.',
      operationId: 'TagResource',
    },
  })
