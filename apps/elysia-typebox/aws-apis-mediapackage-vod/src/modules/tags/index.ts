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
  .get('/tags/:resource-arn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TagsModel.ListTagsForResourceParams,
    headers: TagsModel.ListTagsForResourceHeaders,
    response: { 200: 'ListTagsForResourceResponse' },
    detail: {
      tags: [],
      description: 'Returns a list of the tags assigned to the specified resource.',
      operationId: 'ListTagsForResource',
    },
  })
  .post('/tags/:resource-arn', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TagsModel.TagResourceParams,
    headers: TagsModel.TagResourceHeaders,
    body: TagsModel.TagResourceBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'Adds tags to the specified resource. You can specify one or more tags to add.',
      operationId: 'TagResource',
    },
  })
