import { Elysia, t } from 'elysia'
import {
  ListTagsForResourceResponseSchema,
  MapOfStringSchema,
  StringSchema,
} from '../../components/schemas'
import { TagsModel } from './model'

export const tags = new Elysia()
  .model({
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    MapOfString: MapOfStringSchema,
    String: StringSchema,
  })
  .get('/tags/:ResourceArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TagsModel.ListTagsForResourceParams,
    headers: TagsModel.ListTagsForResourceHeaders,
    response: { 200: 'ListTagsForResourceResponse' },
    detail: {
      tags: [],
      description: 'This operation lists the tags on the resource.',
      operationId: 'ListTagsForResource',
    },
  })
  .post('/tags/:ResourceArn', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TagsModel.TagResourceParams,
    headers: TagsModel.TagResourceHeaders,
    body: TagsModel.TagResourceBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'This operation tags a resource.',
      operationId: 'TagResource',
    },
  })
