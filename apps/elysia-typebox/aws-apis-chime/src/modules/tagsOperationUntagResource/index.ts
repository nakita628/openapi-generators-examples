import { Elysia, t } from 'elysia'
import {
  BadRequestExceptionSchema,
  ForbiddenExceptionSchema,
  NotFoundExceptionSchema,
  ServiceFailureExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TagKeySchema,
  UnauthorizedClientExceptionSchema,
} from '../../components/schemas'
import { TagsOperationUntagResourceModel } from './model'

export const tagsOperationUntagResource = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    ServiceFailureException: ServiceFailureExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    TagKey: TagKeySchema,
    UnauthorizedClientException: UnauthorizedClientExceptionSchema,
  })
  .post('/tags#operation=untag-resource', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: TagsOperationUntagResourceModel.UntagResourceQuery,
    headers: TagsOperationUntagResourceModel.UntagResourceHeaders,
    body: TagsOperationUntagResourceModel.UntagResourceBody,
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
      description:
        'Untags the specified tags from the specified Amazon Chime SDK meeting resource.',
      operationId: 'UntagResource',
    },
  })
