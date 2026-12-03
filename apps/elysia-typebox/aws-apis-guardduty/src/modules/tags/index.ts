import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  InternalServerErrorExceptionSchema,
  ListTagsForResourceResponseSchema,
  TagMapSchema,
  TagResourceResponseSchema,
  TagValueSchema,
} from '../../components/schemas'
import { TagsModel } from './model'

export const tags = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    TagMap: TagMapSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
  })
  .get('/tags/:resourceArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TagsModel.ListTagsForResourceParams,
    headers: TagsModel.ListTagsForResourceHeaders,
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'BadRequestException',
      481: 'InternalServerErrorException',
    },
    detail: {
      tags: [],
      description:
        'Lists tags for a resource. Tagging is currently supported for detectors, finding filters, IP sets, and threat intel sets, with a limit of 50 tags per resource. When invoked, this operation returns all assigned tags for a given resource.',
      operationId: 'ListTagsForResource',
    },
  })
  .post('/tags/:resourceArn', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TagsModel.TagResourceParams,
    headers: TagsModel.TagResourceHeaders,
    body: TagsModel.TagResourceBody,
    response: {
      204: 'TagResourceResponse',
      480: 'BadRequestException',
      481: 'InternalServerErrorException',
    },
    detail: { tags: [], description: 'Adds tags to a resource.', operationId: 'TagResource' },
  })
