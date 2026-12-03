import { Elysia, t } from 'elysia'
import { ActionDescribetrafficsourcesModel } from './model'

export const actionDescribetrafficsources = new Elysia()
  .get('/#Action=DescribeTrafficSources', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribetrafficsourcesModel.GET_DescribeTrafficSourcesQuery,
    headers: ActionDescribetrafficsourcesModel.GET_DescribeTrafficSourcesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Gets information about the traffic sources for the specified Auto Scaling group.</p> <p>You can optionally provide a traffic source type. If you provide a traffic source type, then the results only include that traffic source type.</p> <p>If you do not provide a traffic source type, then the results include all the traffic sources for the specified Auto Scaling group. </p>',
      operationId: 'GET_DescribeTrafficSources',
    },
  })
  .post('/#Action=DescribeTrafficSources', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribetrafficsourcesModel.POST_DescribeTrafficSourcesQuery,
    headers: ActionDescribetrafficsourcesModel.POST_DescribeTrafficSourcesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Gets information about the traffic sources for the specified Auto Scaling group.</p> <p>You can optionally provide a traffic source type. If you provide a traffic source type, then the results only include that traffic source type.</p> <p>If you do not provide a traffic source type, then the results include all the traffic sources for the specified Auto Scaling group. </p>',
      operationId: 'POST_DescribeTrafficSources',
    },
  })
