import { Elysia, t } from 'elysia'
import {
  BadRequestExceptionSchema,
  ConflictExceptionSchema,
  LimitExceededExceptionSchema,
  MapOfStringToStringSchema,
  NotFoundExceptionSchema,
  StringSchema,
  TagsSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { TagsModel } from './model'

export const tags = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    MapOfStringToString: MapOfStringToStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    String: StringSchema,
    Tags: TagsSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .get('/tags/:resource_arn', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: TagsModel.GetTagsParams,
    query: TagsModel.GetTagsQuery,
    headers: TagsModel.GetTagsHeaders,
    response: {
      200: 'Tags',
      480: 'BadRequestException',
      481: 'NotFoundException',
      482: 'UnauthorizedException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Gets the Tags collection for a given resource.',
      operationId: 'GetTags',
    },
  })
  .put('/tags/:resource_arn', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TagsModel.TagResourceParams,
    headers: TagsModel.TagResourceHeaders,
    body: TagsModel.TagResourceBody,
    response: {
      204: t.Void(),
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'NotFoundException',
      484: 'UnauthorizedException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Adds or updates a tag on a given resource.',
      operationId: 'TagResource',
    },
  })
