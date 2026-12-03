import { Elysia, t } from 'elysia'
import {
  BadRequestExceptionSchema,
  ForbiddenExceptionSchema,
  InternalServerErrorExceptionSchema,
  ListTagsForResourceResponseSchema,
  NotFoundExceptionSchema,
  TagsSchema,
  StringSchema,
} from '../../components/schemas'
import { TagsModel } from './model'

export const tags = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
    Tags: TagsSchema,
    String: StringSchema,
  })
  .get('/tags/:resource-arn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TagsModel.ListTagsForResourceParams,
    headers: TagsModel.ListTagsForResourceHeaders,
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'NotFoundException',
      481: 'BadRequestException',
      482: 'InternalServerErrorException',
      483: 'ForbiddenException',
    },
    detail: { tags: [], description: 'Get tags for resource.', operationId: 'ListTagsForResource' },
  })
  .post('/tags/:resource-arn', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TagsModel.TagResourceParams,
    headers: TagsModel.TagResourceHeaders,
    body: TagsModel.TagResourceBody,
    response: {
      204: t.Void(),
      480: 'NotFoundException',
      481: 'BadRequestException',
      482: 'InternalServerErrorException',
      483: 'ForbiddenException',
    },
    detail: { tags: [], description: 'Add tags to a resource.', operationId: 'TagResource' },
  })
