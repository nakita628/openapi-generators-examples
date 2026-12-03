import { Elysia } from 'elysia'
import {
  ListTagsForResourceResponseSchema,
  TagMapSchema,
  TagResourceResponseSchema,
  TagValueSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { TagsModel } from './model'

export const tags = new Elysia()
  .model({
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    TagMap: TagMapSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .get('/tags/:resourceArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TagsModel.ListTagsForResourceParams,
    headers: TagsModel.ListTagsForResourceHeaders,
    response: { 200: 'ListTagsForResourceResponse' },
    detail: {
      tags: [],
      description: 'Lists the tags for the specified resource.',
      operationId: 'ListTagsForResource',
    },
  })
  .post('/tags/:resourceArn', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TagsModel.TagResourceParams,
    headers: TagsModel.TagResourceHeaders,
    body: TagsModel.TagResourceBody,
    response: { 200: 'TagResourceResponse' },
    detail: {
      tags: [],
      description: 'Applies the specified tags to the specified resource.',
      operationId: 'TagResource',
    },
  })
  .delete('/tags/:resourceArn', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: TagsModel.UntagResourceParams,
    query: TagsModel.UntagResourceQuery,
    headers: TagsModel.UntagResourceHeaders,
    response: { 200: 'UntagResourceResponse' },
    detail: {
      tags: [],
      description: 'Removes the specified tags from the specified resource.',
      operationId: 'UntagResource',
    },
  })
