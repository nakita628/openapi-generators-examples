import { Elysia } from 'elysia'
import {
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  ListTagsForResourceResponseSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  TagsSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { TagsResourcearnModel } from './model'

export const tagsResourcearn = new Elysia()
  .model({
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .get('/tags#resourceArn', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TagsResourcearnModel.ListTagsForResourceQuery,
    headers: TagsResourcearnModel.ListTagsForResourceHeaders,
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'ResourceInUseException',
      483: 'ThrottlingException',
      484: 'InternalFailureException',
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
      200: 'TagResourceResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'ResourceInUseException',
      483: 'ThrottlingException',
      484: 'LimitExceededException',
      485: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        'Adds to or modifies the tags of the given resource. Tags are metadata that can be used to manage a resource.',
      operationId: 'TagResource',
    },
  })
