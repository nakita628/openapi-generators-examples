import { Elysia, t } from 'elysia'
import { ActionDeletenetworkinsightspathModel } from './model'

export const actionDeletenetworkinsightspath = new Elysia()
  .get('/#Action=DeleteNetworkInsightsPath', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletenetworkinsightspathModel.GET_DeleteNetworkInsightsPathQuery,
    headers: ActionDeletenetworkinsightspathModel.GET_DeleteNetworkInsightsPathHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified path.',
      operationId: 'GET_DeleteNetworkInsightsPath',
    },
  })
  .post('/#Action=DeleteNetworkInsightsPath', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletenetworkinsightspathModel.POST_DeleteNetworkInsightsPathQuery,
    headers: ActionDeletenetworkinsightspathModel.POST_DeleteNetworkInsightsPathHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified path.',
      operationId: 'POST_DeleteNetworkInsightsPath',
    },
  })
