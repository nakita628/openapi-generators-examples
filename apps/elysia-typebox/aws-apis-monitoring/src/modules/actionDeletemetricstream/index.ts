import { Elysia, t } from 'elysia'
import { ActionDeletemetricstreamModel } from './model'

export const actionDeletemetricstream = new Elysia()
  .get('/#Action=DeleteMetricStream', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletemetricstreamModel.GET_DeleteMetricStreamQuery,
    headers: ActionDeletemetricstreamModel.GET_DeleteMetricStreamHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Permanently deletes the metric stream that you specify.',
      operationId: 'GET_DeleteMetricStream',
    },
  })
  .post('/#Action=DeleteMetricStream', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletemetricstreamModel.POST_DeleteMetricStreamQuery,
    headers: ActionDeletemetricstreamModel.POST_DeleteMetricStreamHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Permanently deletes the metric stream that you specify.',
      operationId: 'POST_DeleteMetricStream',
    },
  })
