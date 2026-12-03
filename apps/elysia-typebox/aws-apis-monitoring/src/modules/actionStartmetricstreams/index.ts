import { Elysia, t } from 'elysia'
import { ActionStartmetricstreamsModel } from './model'

export const actionStartmetricstreams = new Elysia()
  .get('/#Action=StartMetricStreams', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionStartmetricstreamsModel.GET_StartMetricStreamsQuery,
    headers: ActionStartmetricstreamsModel.GET_StartMetricStreamsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Starts the streaming of metrics for one or more of your metric streams.',
      operationId: 'GET_StartMetricStreams',
    },
  })
  .post('/#Action=StartMetricStreams', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionStartmetricstreamsModel.POST_StartMetricStreamsQuery,
    headers: ActionStartmetricstreamsModel.POST_StartMetricStreamsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Starts the streaming of metrics for one or more of your metric streams.',
      operationId: 'POST_StartMetricStreams',
    },
  })
