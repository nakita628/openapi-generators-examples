import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  ForbiddenExceptionSchema,
  ListTagsForResourceResponseSchema,
  NotFoundExceptionSchema,
  ServiceFailureExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  UnauthorizedClientExceptionSchema,
} from '../../components/schemas'
import { TagsArnModel } from './model'

export const tagsArn = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
    ServiceFailureException: ServiceFailureExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    UnauthorizedClientException: UnauthorizedClientExceptionSchema,
  })
  .get('/tags#arn', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TagsArnModel.ListTagsForResourceQuery,
    headers: TagsArnModel.ListTagsForResourceHeaders,
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'NotFoundException',
      483: 'UnauthorizedClientException',
      484: 'ServiceUnavailableException',
      485: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description: 'Lists the tags applied to an Amazon Chime SDK meeting resource.',
      operationId: 'ListTagsForResource',
    },
  })
