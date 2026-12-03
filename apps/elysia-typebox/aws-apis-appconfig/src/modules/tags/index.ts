import { Elysia, t } from 'elysia'
import {
  BadRequestExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourceTagsSchema,
  TagMapSchema,
  TagValueSchema,
} from '../../components/schemas'
import { TagsModel } from './model'

export const tags = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceTags: ResourceTagsSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
  })
  .get('/tags/:ResourceArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TagsModel.ListTagsForResourceParams,
    headers: TagsModel.ListTagsForResourceHeaders,
    response: {
      200: 'ResourceTags',
      480: 'ResourceNotFoundException',
      481: 'BadRequestException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Retrieves the list of key-value tags assigned to the resource.',
      operationId: 'ListTagsForResource',
    },
  })
  .post('/tags/:ResourceArn', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TagsModel.TagResourceParams,
    headers: TagsModel.TagResourceHeaders,
    body: TagsModel.TagResourceBody,
    response: {
      204: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'BadRequestException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Assigns metadata to an AppConfig resource. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define. You can specify a maximum of 50 tags for a resource.',
      operationId: 'TagResource',
    },
  })
