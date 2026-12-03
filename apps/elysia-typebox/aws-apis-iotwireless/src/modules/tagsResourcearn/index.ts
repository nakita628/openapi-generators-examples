import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  InternalServerExceptionSchema,
  ListTagsForResourceResponseSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagResourceResponseSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  TooManyTagsExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { TagsResourcearnModel } from './model'

export const tagsResourcearn = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    TooManyTagsException: TooManyTagsExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/tags#resourceArn', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TagsResourcearnModel.ListTagsForResourceQuery,
    headers: TagsResourcearnModel.ListTagsForResourceHeaders,
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'ConflictException',
      483: 'InternalServerException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Lists the tags (metadata) you have assigned to the resource.',
      operationId: 'ListTagsForResource',
    },
  })
  .post('/tags#resourceArn', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: TagsResourcearnModel.TagResourceQuery,
    headers: TagsResourcearnModel.TagResourceHeaders,
    body: TagsResourcearnModel.TagResourceBody,
    response: {
      204: 'TagResourceResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'ConflictException',
      483: 'InternalServerException',
      484: 'ThrottlingException',
      485: 'TooManyTagsException',
    },
    detail: { tags: [], description: 'Adds a tag to a resource.', operationId: 'TagResource' },
  })
