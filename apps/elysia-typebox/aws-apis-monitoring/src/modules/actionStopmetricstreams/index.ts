import { Elysia, t } from 'elysia'
import { ActionStopmetricstreamsModel } from './model'

export const actionStopmetricstreams = new Elysia()
  .get('/#Action=StopMetricStreams', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionStopmetricstreamsModel.GET_StopMetricStreamsQuery,
    headers: ActionStopmetricstreamsModel.GET_StopMetricStreamsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Stops the streaming of metrics for one or more of your metric streams.',
      operationId: 'GET_StopMetricStreams',
    },
  })
  .post('/#Action=StopMetricStreams', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionStopmetricstreamsModel.POST_StopMetricStreamsQuery,
    headers: ActionStopmetricstreamsModel.POST_StopMetricStreamsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Stops the streaming of metrics for one or more of your metric streams.',
      operationId: 'POST_StopMetricStreams',
    },
  })
