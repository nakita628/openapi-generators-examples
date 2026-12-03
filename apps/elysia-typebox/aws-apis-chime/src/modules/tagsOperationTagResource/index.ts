import { Elysia, t } from 'elysia'
import {
  BadRequestExceptionSchema,
  ForbiddenExceptionSchema,
  NotFoundExceptionSchema,
  ServiceFailureExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  UnauthorizedClientExceptionSchema,
} from '../../components/schemas'
import { TagsOperationTagResourceModel } from './model'

export const tagsOperationTagResource = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    ServiceFailureException: ServiceFailureExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    UnauthorizedClientException: UnauthorizedClientExceptionSchema,
  })
  .post('/tags#operation=tag-resource', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: TagsOperationTagResourceModel.TagResourceQuery,
    headers: TagsOperationTagResourceModel.TagResourceHeaders,
    body: TagsOperationTagResourceModel.TagResourceBody,
    response: {
      204: t.Void(),
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'NotFoundException',
      483: 'UnauthorizedClientException',
      484: 'ServiceUnavailableException',
      485: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description: 'Applies the specified tags to the specified Amazon Chime SDK meeting resource.',
      operationId: 'TagResource',
    },
  })
