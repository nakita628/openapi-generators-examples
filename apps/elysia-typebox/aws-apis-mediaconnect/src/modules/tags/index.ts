import { Elysia, t } from 'elysia'
import {
  BadRequestExceptionSchema,
  InternalServerErrorExceptionSchema,
  ListTagsForResourceResponseSchema,
  NotFoundExceptionSchema,
  MapOfStringSchema,
  StringSchema,
} from '../../components/schemas'
import { TagsModel } from './model'

export const tags = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
    MapOfString: MapOfStringSchema,
    String: StringSchema,
  })
  .get('/tags/:resourceArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TagsModel.ListTagsForResourceParams,
    headers: TagsModel.ListTagsForResourceHeaders,
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'NotFoundException',
      481: 'BadRequestException',
      482: 'InternalServerErrorException',
    },
    detail: {
      tags: [],
      description: 'List all tags on an AWS Elemental MediaConnect resource',
      operationId: 'ListTagsForResource',
    },
  })
  .post('/tags/:resourceArn', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TagsModel.TagResourceParams,
    headers: TagsModel.TagResourceHeaders,
    body: TagsModel.TagResourceBody,
    response: {
      204: t.Void(),
      480: 'NotFoundException',
      481: 'BadRequestException',
      482: 'InternalServerErrorException',
    },
    detail: {
      tags: [],
      description:
        'Associates the specified tags to a resource with the specified resourceArn. If existing tags on a resource are not specified in the request parameters, they are not changed. When a resource is deleted, the tags associated with that resource are deleted as well.',
      operationId: 'TagResource',
    },
  })
