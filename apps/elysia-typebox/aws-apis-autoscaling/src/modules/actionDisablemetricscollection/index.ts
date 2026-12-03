import { Elysia, t } from 'elysia'
import { ActionDisablemetricscollectionModel } from './model'

export const actionDisablemetricscollection = new Elysia()
  .get('/#Action=DisableMetricsCollection', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisablemetricscollectionModel.GET_DisableMetricsCollectionQuery,
    headers: ActionDisablemetricscollectionModel.GET_DisableMetricsCollectionHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Disables group metrics collection for the specified Auto Scaling group.',
      operationId: 'GET_DisableMetricsCollection',
    },
  })
  .post('/#Action=DisableMetricsCollection', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisablemetricscollectionModel.POST_DisableMetricsCollectionQuery,
    headers: ActionDisablemetricscollectionModel.POST_DisableMetricsCollectionHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Disables group metrics collection for the specified Auto Scaling group.',
      operationId: 'POST_DisableMetricsCollection',
    },
  })
