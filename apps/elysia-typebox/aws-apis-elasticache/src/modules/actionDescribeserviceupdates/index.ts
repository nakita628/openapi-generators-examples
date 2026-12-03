import { Elysia, t } from 'elysia'
import { ActionDescribeserviceupdatesModel } from './model'

export const actionDescribeserviceupdates = new Elysia()
  .get('/#Action=DescribeServiceUpdates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeserviceupdatesModel.GET_DescribeServiceUpdatesQuery,
    headers: ActionDescribeserviceupdatesModel.GET_DescribeServiceUpdatesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Returns details of the service updates',
      operationId: 'GET_DescribeServiceUpdates',
    },
  })
  .post('/#Action=DescribeServiceUpdates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeserviceupdatesModel.POST_DescribeServiceUpdatesQuery,
    headers: ActionDescribeserviceupdatesModel.POST_DescribeServiceUpdatesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Returns details of the service updates',
      operationId: 'POST_DescribeServiceUpdates',
    },
  })
