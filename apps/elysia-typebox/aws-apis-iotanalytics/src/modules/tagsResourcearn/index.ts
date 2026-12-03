import { Elysia } from 'elysia'
import {
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  ListTagsForResourceResponseSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagResourceResponseSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { TagsResourcearnModel } from './model'

export const tagsResourcearn = new Elysia()
  .model({
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .get('/tags#resourceArn', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TagsResourcearnModel.ListTagsForResourceQuery,
    headers: TagsResourcearnModel.ListTagsForResourceHeaders,
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'InvalidRequestException',
      481: 'InternalFailureException',
      482: 'ServiceUnavailableException',
      483: 'ThrottlingException',
      484: 'LimitExceededException',
      485: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Lists the tags (metadata) that you have assigned to the resource.',
      operationId: 'ListTagsForResource',
    },
  })
  .post('/tags#resourceArn', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: TagsResourcearnModel.TagResourceQuery,
    headers: TagsResourcearnModel.TagResourceHeaders,
    body: TagsResourcearnModel.TagResourceBody,
    response: {
      204: 'TagResourceResponse',
      480: 'InvalidRequestException',
      481: 'InternalFailureException',
      482: 'ServiceUnavailableException',
      483: 'ThrottlingException',
      484: 'LimitExceededException',
      485: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Adds to or modifies the tags of the given resource. Tags are metadata that can be used to manage a resource.',
      operationId: 'TagResource',
    },
  })
