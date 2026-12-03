import { Elysia, t } from 'elysia'
import { ActionDescribetagsModel } from './model'

export const actionDescribetags = new Elysia()
  .get('/#Action=DescribeTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribetagsModel.GET_DescribeTagsQuery,
    headers: ActionDescribetagsModel.GET_DescribeTagsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the tags for the specified Elastic Load Balancing resources. You can describe the tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, or rules.',
      operationId: 'GET_DescribeTags',
    },
  })
  .post('/#Action=DescribeTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribetagsModel.POST_DescribeTagsQuery,
    headers: ActionDescribetagsModel.POST_DescribeTagsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the tags for the specified Elastic Load Balancing resources. You can describe the tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, or rules.',
      operationId: 'POST_DescribeTags',
    },
  })
