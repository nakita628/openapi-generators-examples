import { Elysia, t } from 'elysia'
import { ActionDescribetagsModel } from './model'

export const actionDescribetags = new Elysia()
  .get('/#Action=DescribeTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribetagsModel.GET_DescribeTagsQuery,
    headers: ActionDescribetagsModel.GET_DescribeTagsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the tags associated with the specified load balancers.',
      operationId: 'GET_DescribeTags',
    },
  })
  .post('/#Action=DescribeTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribetagsModel.POST_DescribeTagsQuery,
    headers: ActionDescribetagsModel.POST_DescribeTagsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the tags associated with the specified load balancers.',
      operationId: 'POST_DescribeTags',
    },
  })
