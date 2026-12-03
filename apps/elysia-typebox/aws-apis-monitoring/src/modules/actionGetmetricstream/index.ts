import { Elysia, t } from 'elysia'
import { ActionGetmetricstreamModel } from './model'

export const actionGetmetricstream = new Elysia()
  .get('/#Action=GetMetricStream', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetmetricstreamModel.GET_GetMetricStreamQuery,
    headers: ActionGetmetricstreamModel.GET_GetMetricStreamHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description: 'Returns information about the metric stream that you specify.',
      operationId: 'GET_GetMetricStream',
    },
  })
  .post('/#Action=GetMetricStream', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetmetricstreamModel.POST_GetMetricStreamQuery,
    headers: ActionGetmetricstreamModel.POST_GetMetricStreamHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description: 'Returns information about the metric stream that you specify.',
      operationId: 'POST_GetMetricStream',
    },
  })
