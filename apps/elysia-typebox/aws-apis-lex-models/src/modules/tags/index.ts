import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  ConflictExceptionSchema,
  InternalFailureExceptionSchema,
  LimitExceededExceptionSchema,
  ListTagsForResourceResponseSchema,
  NotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagResourceResponseSchema,
  TagValueSchema,
} from '../../components/schemas'
import { TagsModel } from './model'

export const tags = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
  })
  .get('/tags/:resourceArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TagsModel.ListTagsForResourceParams,
    headers: TagsModel.ListTagsForResourceHeaders,
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'NotFoundException',
      481: 'BadRequestException',
      482: 'InternalFailureException',
      483: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        'Gets a list of tags associated with the specified resource. Only bots, bot aliases, and bot channels can have tags associated with them.',
      operationId: 'ListTagsForResource',
    },
  })
  .post('/tags/:resourceArn', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TagsModel.TagResourceParams,
    headers: TagsModel.TagResourceHeaders,
    body: TagsModel.TagResourceBody,
    response: {
      204: 'TagResourceResponse',
      480: 'NotFoundException',
      481: 'BadRequestException',
      482: 'ConflictException',
      483: 'InternalFailureException',
      484: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        'Adds the specified tags to the specified resource. If a tag key already exists, the existing value is replaced with the new value.',
      operationId: 'TagResource',
    },
  })
