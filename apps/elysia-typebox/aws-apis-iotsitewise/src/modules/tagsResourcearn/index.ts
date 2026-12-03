import { Elysia } from 'elysia'
import {
  ConflictingOperationExceptionSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  ListTagsForResourceResponseSchema,
  ResourceNotFoundExceptionSchema,
  TagMapSchema,
  TagResourceResponseSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  TooManyTagsExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { TagsResourcearnModel } from './model'

export const tagsResourcearn = new Elysia()
  .model({
    ConflictingOperationException: ConflictingOperationExceptionSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagMap: TagMapSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    TooManyTagsException: TooManyTagsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .get('/tags#resourceArn', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TagsResourcearnModel.ListTagsForResourceQuery,
    headers: TagsResourcearnModel.ListTagsForResourceHeaders,
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'InvalidRequestException',
      481: 'InternalFailureException',
      482: 'ThrottlingException',
      483: 'ResourceNotFoundException',
      484: 'ConflictingOperationException',
      485: 'LimitExceededException',
      486: 'UnauthorizedException',
    },
    detail: {
      tags: [],
      description: 'Retrieves the list of tags for an IoT SiteWise resource.',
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
      481: 'InternalFailureException',
      482: 'ThrottlingException',
      483: 'ResourceNotFoundException',
      484: 'ConflictingOperationException',
      485: 'LimitExceededException',
      486: 'UnauthorizedException',
      487: 'TooManyTagsException',
    },
    detail: {
      tags: [],
      description:
        "Adds tags to an IoT SiteWise resource. If a tag already exists for the resource, this operation updates the tag's value.",
      operationId: 'TagResource',
    },
  })
