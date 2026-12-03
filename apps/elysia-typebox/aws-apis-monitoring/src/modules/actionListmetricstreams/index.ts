import { Elysia, t } from 'elysia'
import { ActionListmetricstreamsModel } from './model'

export const actionListmetricstreams = new Elysia()
  .get('/#Action=ListMetricStreams', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListmetricstreamsModel.GET_ListMetricStreamsQuery,
    headers: ActionListmetricstreamsModel.GET_ListMetricStreamsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of metric streams in this account.',
      operationId: 'GET_ListMetricStreams',
    },
  })
  .post('/#Action=ListMetricStreams', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListmetricstreamsModel.POST_ListMetricStreamsQuery,
    headers: ActionListmetricstreamsModel.POST_ListMetricStreamsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of metric streams in this account.',
      operationId: 'POST_ListMetricStreams',
    },
  })
