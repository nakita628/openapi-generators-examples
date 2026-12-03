import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  InternalServerExceptionSchema,
  ListTagsForResourceResponseSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagResourceResponseSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { TagsModel } from './model'

export const tags = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/tags/:resourceArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TagsModel.ListTagsForResourceParams,
    headers: TagsModel.ListTagsForResourceHeaders,
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Lists the tags for a specified resource.',
      operationId: 'ListTagsForResource',
    },
  })
  .post('/tags/:resourceArn', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TagsModel.TagResourceParams,
    headers: TagsModel.TagResourceHeaders,
    body: TagsModel.TagResourceBody,
    response: {
      200: 'TagResourceResponse',
      480: 'ValidationException',
      481: 'ServiceQuotaExceededException',
      482: 'AccessDeniedException',
      483: 'ResourceNotFoundException',
      484: 'ConflictException',
      485: 'ThrottlingException',
      486: 'InternalServerException',
    },
    detail: { tags: [], description: 'Tags a specified resource.', operationId: 'TagResource' },
  })
