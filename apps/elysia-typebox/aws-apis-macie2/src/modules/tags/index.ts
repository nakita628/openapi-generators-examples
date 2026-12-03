import { Elysia } from 'elysia'
import {
  ListTagsForResourceResponseSchema,
  TagMapSchema,
  TagResourceResponseSchema,
  StringSchema,
} from '../../components/schemas'
import { TagsModel } from './model'

export const tags = new Elysia()
  .model({
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    TagMap: TagMapSchema,
    TagResourceResponse: TagResourceResponseSchema,
    String: StringSchema,
  })
  .get('/tags/:resourceArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TagsModel.ListTagsForResourceParams,
    headers: TagsModel.ListTagsForResourceHeaders,
    response: { 200: 'ListTagsForResourceResponse' },
    detail: {
      tags: [],
      description:
        'Retrieves the tags (keys and values) that are associated with an Amazon Macie resource.',
      operationId: 'ListTagsForResource',
    },
  })
  .post('/tags/:resourceArn', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TagsModel.TagResourceParams,
    headers: TagsModel.TagResourceHeaders,
    body: TagsModel.TagResourceBody,
    response: { 204: 'TagResourceResponse' },
    detail: {
      tags: [],
      description:
        'Adds or updates one or more tags (keys and values) that are associated with an Amazon Macie resource.',
      operationId: 'TagResource',
    },
  })
